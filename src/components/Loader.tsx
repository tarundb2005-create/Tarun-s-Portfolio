import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const words = ["T", "A", "R", "U", "N"];
const dots = [".", ".", "."];

export function Loader({ onDone }: { onDone?: () => void }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [dotIndex, setDotIndex] = useState(-1);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    if (wordIndex < words.length) {
      const timer = setTimeout(() => setWordIndex((i) => i + 1), 180);
      return () => clearTimeout(timer);
    }
    if (dotIndex < dots.length - 1) {
      const timer = setTimeout(() => setDotIndex((i) => i + 1), 180);
      return () => clearTimeout(timer);
    }
    const done = setTimeout(() => setExit(true), 650);
    const cleanup = setTimeout(() => onDone?.(), 1250);
    return () => {
      clearTimeout(done);
      clearTimeout(cleanup);
    };
  }, [wordIndex, dotIndex, onDone]);

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-paper flex flex-col items-center justify-center"
        >
          <div className="grain absolute inset-0 pointer-events-none opacity-60" />
          <div className="flex items-baseline font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-ink">
            {words.map((letter, i) => (
              <motion.span
                key={letter}
                initial={{ opacity: 0, y: 24, rotate: -6 }}
                animate={
                  i <= wordIndex
                    ? { opacity: 1, y: 0, rotate: 0 }
                    : { opacity: 0, y: 24, rotate: -6 }
                }
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={i === 0 ? "text-lime" : ""}
              >
                {letter}
              </motion.span>
            ))}
            {dots.map((dot, i) => (
              <motion.span
                key={`dot-${i}`}
                initial={{ opacity: 0, scale: 0 }}
                animate={
                  i <= dotIndex
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0 }
                }
                transition={{ duration: 0.3, ease: "backOut" }}
                className="text-primary ml-0.5"
              >
                {dot}
              </motion.span>
            ))}
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: (wordIndex + dotIndex + 1) / (words.length + dots.length) }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 h-1 w-32 md:w-48 bg-ink origin-left"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
