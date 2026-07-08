"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LINES = [
  "> Initializing mission control...",
  "> Syncing orbital habit network...",
  "> Calibrating streak telemetry...",
  "> Access granted. Welcome aboard, Commander.",
];

export function TerminalBoot({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      onDone();
      return;
    }

    if (lineIndex >= LINES.length) {
      const t = setTimeout(() => {
        setVisible(false);
        onDone();
      }, 500);
      return () => clearTimeout(t);
    }

    const currentLine = LINES[lineIndex];
    if (charIndex < currentLine.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 18);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, 260);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lineIndex, charIndex]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-full max-w-lg px-6 font-mono text-sm text-neon-cyan">
            {LINES.slice(0, lineIndex).map((line, i) => (
              <p key={i} className="mb-1.5 opacity-70">
                {line}
              </p>
            ))}
            {lineIndex < LINES.length && (
              <p className="mb-1.5">
                {LINES[lineIndex].slice(0, charIndex)}
                <span className="term-cursor" />
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
