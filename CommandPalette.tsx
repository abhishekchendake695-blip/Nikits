import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, Code2, Mail, User, Zap, Search, X } from "lucide-react";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const commands = [
  { id: "about",   icon: User,     label: "About me",          sub: "Developer & Author from Solapur", href: "#about" },
  { id: "niki",    icon: Zap,      label: "ABHYNEX NIKI v1.3", sub: "AI voice assistant · Android",    href: "#software" },
  { id: "books",   icon: BookOpen, label: "My Books",           sub: "Three published titles",          href: "#books" },
  { id: "code",    icon: Code2,    label: "Software & Projects",sub: "Android · Python · AI",           href: "#software" },
  { id: "contact", icon: Mail,     label: "Say hello",          sub: "abhishekchendake23@gmail.com",    href: "#contact" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = commands.filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.sub.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "/" || (e.metaKey && e.key === "k")) && !open) {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
      if (!open) return;
      if (e.key === "ArrowDown") { e.preventDefault(); setCursor((c) => Math.min(c + 1, filtered.length - 1)); }
      if (e.key === "ArrowUp")   { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)); }
      if (e.key === "Enter" && filtered[cursor]) {
        const href = filtered[cursor].href;
        setOpen(false);
        setTimeout(() => { document.querySelector<HTMLElement>(href)?.scrollIntoView({ behavior: "smooth" }); }, 200);
      }
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, [open, cursor, filtered]);

  useEffect(() => { if (open) { setQuery(""); setCursor(0); setTimeout(() => inputRef.current?.focus(), 80); } }, [open]);
  useEffect(() => { setCursor(0); }, [query]);

  return (
    <>
      {/* Trigger hint */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.6 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-6 left-1/2 z-[80] hidden -translate-x-1/2 items-center gap-3 rounded-full border border-line bg-coal/80 px-5 py-2.5 font-mono text-[9px] uppercase tracking-[0.3em] text-sand shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 hover:border-ember/50 hover:text-ember md:flex"
        aria-label="Open command palette"
      >
        <Search className="h-3 w-3" />
        <span>Press <kbd className="mx-1 rounded border border-line px-1.5 py-0.5 text-[8px] text-ember">/</kbd> to explore</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[160] bg-ink/70 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
              key="panel"
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -16 }}
              transition={{ duration: 0.35, ease }}
              className="fixed left-1/2 top-[18%] z-[161] w-full max-w-xl -translate-x-1/2 overflow-hidden rounded-3xl border border-line bg-coal/95 shadow-[0_40px_120px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
            >
              {/* glow top */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/50 to-transparent" />

              {/* Search input */}
              <div className="flex items-center gap-4 border-b border-line px-5 py-4">
                <Search className="h-4 w-4 shrink-0 text-ember" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search sections, projects, books…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent font-mono text-[13px] text-bone placeholder:text-faint focus:outline-none"
                />
                <button onClick={() => setOpen(false)} className="text-faint hover:text-bone">
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Results */}
              <div className="p-2">
                {filtered.length === 0 && (
                  <p className="py-10 text-center font-mono text-[11px] text-faint">No results found</p>
                )}
                {filtered.map((cmd, i) => {
                  const Icon = cmd.icon;
                  return (
                    <a
                      key={cmd.id}
                      href={cmd.href}
                      onClick={() => setOpen(false)}
                      onMouseEnter={() => setCursor(i)}
                      className={`group flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors duration-150 ${
                        i === cursor ? "bg-ember/10" : "hover:bg-ember/5"
                      }`}
                    >
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors duration-200 ${
                          i === cursor ? "border-ember/50 bg-ember/15 text-ember" : "border-line bg-ash/50 text-faint"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="flex-1">
                        <p className="text-[13px] font-medium text-bone">{cmd.label}</p>
                        <p className="mt-0.5 font-mono text-[10px] text-faint">{cmd.sub}</p>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 transition-all duration-200 ${
                          i === cursor ? "translate-x-1 text-ember" : "text-faint/40"
                        }`}
                      />
                    </a>
                  );
                })}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-line px-5 py-3">
                <div className="flex items-center gap-4 font-mono text-[9px] text-faint">
                  <span><kbd className="rounded border border-line px-1.5 py-0.5 text-ember">↑↓</kbd> navigate</span>
                  <span><kbd className="rounded border border-line px-1.5 py-0.5 text-ember">↵</kbd> go</span>
                  <span><kbd className="rounded border border-line px-1.5 py-0.5 text-ember">esc</kbd> close</span>
                </div>
                <span className="font-mono text-[9px] text-ember">ABHYNEX</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
