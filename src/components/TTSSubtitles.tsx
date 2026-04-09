import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ttsService, TTSState } from "../services/ttsService";

export default function TTSSubtitles() {
  const [ttsState, setTtsState] = useState<TTSState>({ isPlaying: false, currentText: "", status: 'idle' });

  useEffect(() => {
    const unsubscribe = ttsService.subscribe(setTtsState);
    return unsubscribe;
  }, []);

  const isVisible = !!ttsState.currentText;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="w-[90%] max-w-2xl mx-auto z-50 pointer-events-none"
        >
          <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl px-5 py-3 shadow-2xl border border-white/10">
            <p className="text-white text-sm md:text-base text-center leading-relaxed tracking-wide font-medium">
              {ttsState.currentText}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
