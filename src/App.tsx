import React, { useState, useEffect, useCallback, useRef } from "react";
import { Play, Square, ChevronLeft, ChevronRight, RotateCcw, Loader, Pause, Home } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import GeometrySVG from "./components/GeometrySVG";
import TTSSubtitles from "./components/TTSSubtitles";
import { steps } from "./data/steps";
import { ttsService, TTSState } from "./services/ttsService";

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showQuestion, setShowQuestion] = useState(false);
  const [ttsState, setTtsState] = useState<TTSState>({ isPlaying: false, currentText: "", status: 'idle' });

  useEffect(() => {
    const unsubscribe = ttsService.subscribe(setTtsState);
    return unsubscribe;
  }, []);

  // 当步骤改变时停止 TTS (or auto-play if preferred, but AreaMin stops it)
  useEffect(() => {
    ttsService.stop();
  }, [currentStep]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
  };

  const toggleTTS = useCallback(() => {
    if (ttsState.status === 'playing') {
      ttsService.stop();
    } else {
      ttsService.play(steps[currentStep].tts);
    }
  }, [ttsState.status, currentStep]);

  const ttsIcon = () => {
    switch (ttsState.status) {
      case 'loading': return <Loader className="w-5 h-5 animate-spin" />;
      case 'playing': return <Pause className="w-5 h-5" />;
      default:        return <Play  className="w-5 h-5" />;
    }
  };

  const ttsLabel = () => {
    switch (ttsState.status) {
      case 'loading': return '生成中…';
      case 'playing': return '停止讲解';
      case 'error':   return '重试讲解';
      default:        return '🧑‍🏫 Tina老师讲解';
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col border border-slate-200">
        
        {/* Header */}
        <header className="h-16 border-b border-slate-200 px-6 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <a href="/" className="text-slate-400 hover:text-blue-600 transition-colors p-1" title="返回主页"><Home className="w-5 h-5" /></a>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full tracking-wider">
              几何动点
            </span>
            <div className="relative cursor-help" onMouseEnter={() => setShowQuestion(true)} onMouseLeave={() => setShowQuestion(false)}>
              <h1 className="text-lg font-bold text-slate-800">等角线四边形与面积最值探究</h1>
              <AnimatePresence>
                {showQuestion && (
                  <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute z-50 top-full left-0 mt-2 p-2 bg-white rounded-xl shadow-2xl border border-slate-200 w-[400px]">
                    <div className="text-xs text-slate-400 mb-1 px-1">题目原题预览</div>
                    <img src="/images/3.png" alt="题目原题" className="w-full h-auto rounded-lg border border-slate-100" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            进度 {currentStep + 1} / {steps.length}
          </div>
        </header>

        {/* Main Content Area (Fixed Height: 570px) */}
        <main className="flex flex-col md:flex-row h-[570px] relative overflow-hidden">
          {/* Left: Geometry SVG Area */}
          <div className="w-full md:w-[55%] h-full relative bg-white border-r border-slate-200">
            {/* SVG @ 400x400 top-left */}
            <div className="absolute top-0 left-0 w-[400px] h-[400px] p-4 flex items-start justify-start">
              <GeometrySVG step={currentStep} />
            </div>
            {/* Subtitles bottom-left */}
            <div className="absolute bottom-4 left-0 right-0 z-20">
              <TTSSubtitles />
            </div>
          </div>

          {/* Right: Step Explanation Area */}
          <div className="w-full md:w-[45%] h-full bg-slate-50 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex-1 p-8 flex flex-col gap-6 overflow-y-auto"
              >
                {/* Step Title */}
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 text-blue-500">
                    {(() => {
                      const icon = (steps[currentStep] as any).icon;
                      if (!icon) return null;
                      if (React.isValidElement(icon)) return icon;
                      const IconComp = icon as any;
                      return <IconComp className="w-5 h-5" />;
                    })()}
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800">{steps[currentStep].title}</h2>
                </div>

                {/* Description Box */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <p className="text-slate-700 text-lg leading-relaxed font-medium">
                    {steps[currentStep].desc}
                  </p>
                </div>

                {/* Detail Box */}
                <div className="bg-slate-100/50 p-6 rounded-2xl border border-slate-200/60 backdrop-blur-sm">
                  <h3 className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-widest">详细推导过程</h3>
                  <div className="text-slate-600 leading-loose whitespace-pre-line text-base font-medium">
                    {steps[currentStep].detail}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Footer Controls */}
        <footer className="h-16 border-t border-slate-200 bg-white px-6 grid grid-cols-3 items-center shrink-0">
          <div className="flex justify-start">
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-medium text-sm transition-colors py-2 px-4 hover:bg-slate-50 rounded-lg"
            >
              <RotateCcw className="w-4 h-4" />
              重新开始
            </button>
          </div>

          <div className="flex justify-center">
            <button
              onClick={toggleTTS}
              disabled={ttsState.status === 'loading'}
              className={`flex items-center justify-center gap-2 px-8 py-2.5 rounded-full font-bold text-white transition-all shadow-md active:scale-95 ${
                ttsState.status === 'playing' ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-200' :
                ttsState.status === 'error' ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-200' :
                'bg-blue-600 hover:bg-blue-700 shadow-blue-200'
              } disabled:opacity-70 disabled:cursor-not-allowed text-sm`}
            >
              {ttsIcon()}
              {ttsLabel()}
            </button>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="flex items-center gap-1 px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm font-medium shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
              上一步
            </button>
            <button
              onClick={handleNext}
              disabled={currentStep === steps.length - 1}
              className="flex items-center gap-1 px-5 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm font-medium shadow-sm"
            >
              {currentStep === steps.length - 1 ? '讲解完成' : '下一步'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </footer>

      </div>
    </div>
  );
}
