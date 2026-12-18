"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];
const RUN = 1.15;
const CB_LOGO = "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797573332161-o7pckeej.png";

type LaunchfolioLoaderProps = {
  name: string;
  role?: string;
};

const QUIET = "text-[color:var(--heading-quiet,color-mix(in_srgb,var(--foreground)_49%,var(--background)))]";

const Words = ({ text, start, className }: { text: string; start: number; className: string }) => (
  <div className={className}>
    {text.split(/\s+/).map((word, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0.001, filter: "blur(6px)", y: 12 }}
        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT, delay: start + i * 0.05 }}
        className="inline-block [&:not(:last-child)]:mr-[0.25em]"
      >
        {word}
      </motion.div>
    ))}
  </div>
);

const LaunchfolioLoader = ({ name, role = "Portfolio" }: LaunchfolioLoaderProps) => {
  const reduce = useReducedMotion();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && window.sessionStorage.getItem("cb_intro_seen")) {
        setGone(true);
        return;
      }
    } catch {
      // ignore storage error
    }

    if (reduce) {
      setGone(true);
      return;
    }

    try {
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem("cb_intro_seen", "true");
      }
    } catch {
      // ignore storage error
    }

    const timer = window.setTimeout(() => setGone(true), RUN * 1000);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  if (reduce || gone) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-svh overflow-clip">
      {/* Background layer */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: "linear", delay: 0.8 }}
        className="absolute inset-0 bg-background/95 backdrop-blur-md"
      />

      {/* Main content layer */}
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3, ease: [0.55, 0, 1, 0.45], delay: 0.8 }}
        className="absolute inset-0 flex flex-col items-center justify-center gap-4"
      >
        {/* CB Monogram with Cobalt Light Sweep */}
        <div className="relative overflow-hidden rounded-xl p-2">
          <motion.img
            src={CB_LOGO}
            alt="CB Monogram"
            initial={{ opacity: 0, scale: 0.8, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="h-16 w-auto shrink-0 object-contain"
          />
          {/* Cobalt Light Sweep */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            transition={{ duration: 0.65, ease: EASE_IN_OUT, delay: 0.2 }}
            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-accent/80 to-transparent mix-blend-screen"
          />
        </div>

        <div className="text-center text-[length:var(--text-h2)] leading-[1.05] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] font-semibold">
          <Words text={name} start={0.15} className="text-foreground" />
          <Words text={role} start={0.3} className={QUIET} />
        </div>
      </motion.div>

      {/* Bottom Cobalt Line Sweep */}
      <div className="absolute left-1/2 top-[calc(50%_+_6rem)] w-[min(80%,24rem)] -translate-x-1/2">
        <motion.div
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{
            scaleX: { duration: 0.6, ease: EASE_IN_OUT, delay: 0.1 },
            opacity: { duration: 0.25, ease: "linear", delay: 0.85 }
          }}
          className="h-0.5 origin-left bg-accent shadow-[0_0_12px_var(--accent)]"
        />
      </div>
    </div>
  );
};

export default LaunchfolioLoader;
