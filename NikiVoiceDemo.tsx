import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Mic, MicOff, Volume2 } from "lucide-react";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const conversations: { q: string; a: string; lang: string }[] = [
  { q: "नमस्कार Niki!", a: "नमस्कार! मी तुमच्या सेवेत आहे. आज मी तुम्हाला कशात मदत करू?", lang: "मराठी" },
  { q: "Niki, create a Word file", a: "Sure! Opening the document editor now. What should I name the file?", lang: "English" },
  { q: "Niki, today का plan बताओ", a: "आपका Daily 5 तैयार है — Physics revise करो, फिर 6 PM पर viva है।", lang: "हिंदी" },
  { q: "Niki, safe word activate", a: "Touch Guard activated. SOS location SMS ready. Stay safe — I'm watching.", lang: "English" },
  { q: "Niki, 3D DNA lab खोलो", a: "Study space launching… DNA double-helix model loaded in 3D lab!", lang: "English" },
];

const BARS = 36;

export function NikiVoiceDemo() {
  const [active, setActive] = useState(false);
  const [convIdx, setConvIdx] = useState(0);
  const [phase, setPhase] = useState<"idle" | "listening" | "thinking" | "speaking">("idle");
  const timerRef = useRef<number>(0);

  const conv = conversations[convIdx];

  const startDemo = () => {
    if (active) return;
    setActive(true);
    setPhase("listening");
    timerRef.current = window.setTimeout(() => {
      setPhase("thinking");
      timerRef.current = window.setTimeout(() => {
        setPhase("speaking");
        timerRef.current = window.setTimeout(() => {
          setPhase("idle");
          setActive(false);
          setConvIdx((p) => (p + 1) % conversations.length);
        }, 2800);
      }, 900);
    }, 1600);
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const statusMap = {
    idle: { label: "Tap to activate", color: "text-faint" },
    listening: { label: "Listening…", color: "text-ember" },
    thinking: { label: "Processing…", color: "text-gold" },
    speaking: { label: "Speaking", color: "text-green-400" },
  };

  return (
    <div className="relative mx-auto max-w-xl">
      {/* container */}
      <div className="relative overflow-hidden rounded-3xl border border-line bg-coal/60 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/40 to-transparent" />
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-ember/8 blur-3xl" />

        {/* header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.4em] text-ember">NIKI Interactive Demo</p>
            <p className="mt-1 font-mono text-[8px] text-faint">Try a live conversation</p>
          </div>
          <span className={`flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.26em] transition-colors duration-500 ${statusMap[phase].color}`}>
            {phase === "speaking" && <Volume2 className="h-3 w-3" />}
            {statusMap[phase].label}
          </span>
        </div>

        {/* orb + waveform */}
        <div className="mt-6 flex flex-col items-center">
          <button
            onClick={startDemo}
            disabled={active}
            aria-label="Activate NIKI voice demo"
            className="group relative focus:outline-none"
          >
            {/* rings */}
            <AnimatePresence>
              {active && (
                <>
                  {[1, 2, 3].map((r) => (
                    <motion.div
                      key={r}
                      initial={{ opacity: 0.6, scale: 1 }}
                      animate={{ opacity: 0, scale: 1 + r * 0.38 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.4 + r * 0.3, repeat: Infinity, delay: r * 0.22 }}
                      className="absolute inset-0 rounded-full border border-ember/60"
                    />
                  ))}
                </>
              )}
            </AnimatePresence>

            {/* orb */}
            <motion.div
              animate={{
                scale: phase === "listening" ? [1, 1.1, 1] : phase === "speaking" ? [1, 1.08, 1] : 1,
                boxShadow: active
                  ? ["0 0 30px rgba(232,163,61,.35)", "0 0 60px rgba(232,163,61,.55)", "0 0 30px rgba(232,163,61,.35)"]
                  : "0 0 20px rgba(232,163,61,.18)",
              }}
              transition={{ duration: 1.4, repeat: active ? Infinity : 0, ease: "easeInOut" }}
              className="relative h-24 w-24 rounded-full bg-[radial-gradient(circle_at_35%_28%,#f5d280,#e8a33d_40%,#8b5a1a_75%,#3d2508)] shadow-[0_8px_32px_rgba(232,163,61,0.25)]"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                {active ? (
                  <Mic className="h-7 w-7 text-ink" />
                ) : (
                  <MicOff className="h-6 w-6 text-ink/60" />
                )}
              </div>
            </motion.div>
          </button>

          {/* waveform */}
          <div className="mt-5 flex h-10 w-full max-w-xs items-center justify-center gap-[2.5px]">
            {Array.from({ length: BARS }).map((_, i) => (
              <motion.span
                key={i}
                className="w-[2.5px] rounded-full bg-ember"
                animate={
                  phase === "listening" || phase === "speaking"
                    ? { height: [3, 10 + Math.sin(i * 0.6) * 20, 3], opacity: [0.3, 0.9, 0.3] }
                    : { height: 3, opacity: 0.15 }
                }
                transition={
                  phase === "listening" || phase === "speaking"
                    ? { duration: 0.7 + (i % 5) * 0.14, repeat: Infinity, repeatType: "reverse", delay: i * 0.03, ease: "easeInOut" }
                    : { duration: 0.5 }
                }
              />
            ))}
          </div>
        </div>

        {/* Demo Message / Suggestions */}
        <div className="mt-8">
          <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.3em] text-faint">Try asking Niki —</p>
          <div className="no-scrollbar -mx-2 flex gap-2 overflow-x-auto px-2">
            {conversations.map((c, i) => (
              <button
                key={i}
                onClick={() => {
                  if (!active) {
                    setConvIdx(i);
                    startDemo();
                  }
                }}
                disabled={active}
                className={`shrink-0 rounded-full border border-line bg-ash/40 px-4 py-2 text-[11px] text-sand transition-all duration-300 hover:border-ember/40 hover:text-ember ${
                  active && convIdx === i ? "border-ember bg-ember/10 text-ember" : ""
                }`}
              >
                "{c.q}"
              </button>
            ))}
          </div>
        </div>

        {/* conversation display */}
        <div className="mt-8 min-h-[140px] space-y-4 rounded-2xl border border-line/30 bg-black/20 p-5 backdrop-blur-md">
          {/* user */}
          <AnimatePresence mode="wait">
            {active && (phase === "listening" || phase === "thinking" || phase === "speaking") && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex justify-end"
              >
                <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-ember px-4 py-2.5 text-[12.5px] leading-snug font-medium text-ink shadow-[0_4px_12px_rgba(232,163,61,0.2)]">
                  {conv.q}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* NIKI reply */}
          <AnimatePresence mode="wait">
            {phase === "speaking" && (
              <motion.div
                key={convIdx + "reply"}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease }}
                className="flex items-start gap-3"
              >
                <div className="relative">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-ember font-marathi text-base text-ink shadow-[0_0_12px_rgba(232,163,61,0.4)]">
                    नि
                  </span>
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-coal" />
                </div>
                <div className="max-w-[85%] rounded-2xl rounded-bl-sm border border-line bg-ash/80 px-4 py-2.5 text-[12.5px] leading-relaxed text-bone/90 shadow-xl">
                  {conv.a}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!active && (
            <div className="flex h-full items-center justify-center py-10 opacity-30">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em]">Waiting for command…</p>
            </div>
          )}
        </div>

        {/* lang badge */}
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-faint">
            Language · {conv.lang}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-ember">
            {convIdx + 1} / {conversations.length}
          </span>
        </div>
      </div>
    </div>
  );
}
