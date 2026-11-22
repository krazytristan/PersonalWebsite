import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles, Terminal, CheckCircle2 } from "lucide-react";
import { sounds } from "../utils/audio";

export default function IntroSplash({ onComplete }) {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(1); // 1: "Welcome to my portfolio", 2: Tristan's Name, 3: Picture / Image & Complete
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      onComplete?.();
      return;
    }

    const t1 = setTimeout(() => {
      setStep(2);
      sounds.playClick();
    }, 1800);

    const t2 = setTimeout(() => {
      setStep(3);
      sounds.playSuccess();
    }, 3800);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    const t3 = setTimeout(() => {
      onComplete?.();
    }, 6200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearInterval(progressInterval);
    };
  }, [onComplete, reduceMotion]);

  const handleSkip = () => {
    sounds.playPop();
    onComplete?.();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[9999] bg-[#0F0A1A] text-[#F5F3FF] flex flex-col justify-between items-center px-6 py-8 select-none overflow-hidden"
    >
      {/* Radiant Violet & Lavender Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] bg-gradient-to-tr from-[#8B5CF6]/25 via-[#A78BFA]/15 to-transparent rounded-full blur-[150px] pointer-events-none" />

      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none" />

      {/* Top Header */}
      <div className="w-full max-w-4xl flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2 text-xs font-mono text-[#B8A9CC]">
          <Terminal className="w-3.5 h-3.5 text-[#8B5CF6]" />
          <span>INITIALIZING ENVIRONMENT // V3.5</span>
        </div>

        <button
          onClick={handleSkip}
          className="px-3.5 py-1.5 rounded-full glass-panel border border-[#A78BFA]/20 text-xs font-mono text-[#F5F3FF] hover:border-[#8B5CF6]/60 transition flex items-center gap-1.5"
        >
          <span>Enter Portfolio</span>
          <ArrowRight className="w-3 h-3 text-[#A78BFA]" />
        </button>
      </div>

      {/* Middle Animated Stages */}
      <div className="relative z-10 w-full max-w-2xl text-center flex flex-col items-center justify-center my-auto min-h-[380px]">
        <AnimatePresence mode="wait">
          {/* STEP 1: "Welcome to my portfolio" */}
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -25, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/35 text-[#C4B5FD] text-xs font-mono font-semibold tracking-widest uppercase mb-6">
                <Sparkles className="w-3.5 h-3.5 text-[#A78BFA]" />
                <span>Greetings</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#F5F3FF] leading-tight">
                Welcome to my{" "}
                <span className="bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#C4B5FD] bg-clip-text text-transparent">
                  portfolio
                </span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-[#B8A9CC] font-mono tracking-wide">
                Architecting high-availability platforms & digital infrastructure
              </p>
            </motion.div>
          )}

          {/* STEP 2: Name & Role */}
          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -25, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <div className="text-xs font-mono uppercase tracking-widest text-[#A78BFA] mb-3">
                SYSTEMS ARCHITECT & IT EDUCATOR
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#F5F3FF] leading-none">
                Tristan Jorge{" "}
                <span className="block mt-2 bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#C4B5FD] bg-clip-text text-transparent">
                  Cuartero
                </span>
              </h1>

              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#211633] border border-[#A78BFA]/20 text-xs font-mono text-[#F5F3FF]">
                  Batangas, Philippines
                </span>
                <span className="px-3 py-1 rounded-full bg-[#211633] border border-[#A78BFA]/20 text-xs font-mono text-[#C4B5FD]">
                  Full-Stack & Cloud Architecture
                </span>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Picture / Image */}
          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              {/* Picture Frame with Glowing Violet Rim */}
              <div className="relative mb-5 group">
                <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-[#8B5CF6] via-[#A78BFA] to-[#C4B5FD] opacity-65 blur-xl animate-pulse" />

                <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-[#A78BFA]/40 shadow-2xl p-1 bg-[#1A1029]">
                  <img
                    src="/images/portratit.png"
                    alt="Tristan Jorge Cuartero"
                    className="w-full h-full object-cover object-center rounded-full filter contrast-[1.05]"
                  />
                </div>

                <div className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-[#8B5CF6] text-white border-2 border-[#0F0A1A] shadow-lg">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>

              <div className="text-xl sm:text-2xl font-black text-[#F5F3FF]">
                Tristan Jorge Cuartero
              </div>

              <p className="text-xs sm:text-sm text-[#B8A9CC] font-mono mt-1">
                Batangas State University • Systems Architect & Educator
              </p>

              <button
                onClick={handleSkip}
                className="mt-6 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] text-white font-semibold text-xs tracking-wide shadow-lg shadow-[#8B5CF6]/35 hover:scale-105 active:scale-95 transition flex items-center gap-2"
              >
                <span>Launch Experience</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Progress Bar */}
      <div className="w-full max-w-md relative z-10 flex flex-col items-center gap-2">
        <div className="w-full bg-[#211633] rounded-full h-1.5 overflow-hidden border border-[#A78BFA]/20">
          <motion.div
            className="h-full bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#C4B5FD] rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between w-full text-[10px] font-mono text-[#B8A9CC]">
          <span>Booting Services...</span>
          <span>{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}
