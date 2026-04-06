import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ttsService, TTSState } from "../services/ttsService";

export default function TTSSubtitles() {
  const [ttsState, setTtsState] = useState<TTSState>({ isPlaying: false, currentText: "" });

  useEffect(() => {
    const unsubscribe = ttsService.subscribe(setTtsState);
    return unsubscribe;
  }, []);

  return (
    <AnimatePresence>
      {ttsState.isPlaying && ttsState.currentText && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] max-w-lg z-50 pointer-events-none"
        >
          <div className="bg-slate-900/80 backdrop-blur-md rounded-xl p-4 shadow-2xl border border-white/10">
            <p className="text-white/90 text-center text-sm md:text-base leading-relaxed font-medium tracking-wide">
              {ttsState.currentText}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
