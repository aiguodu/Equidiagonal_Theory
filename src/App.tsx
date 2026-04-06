import { useState, useEffect } from "react";
import { Play, Square, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import GeometrySVG from "./components/GeometrySVG";
import StepPanel from "./components/StepPanel";
import TTSSubtitles from "./components/TTSSubtitles";
import { steps } from "./data/steps";
import { ttsService } from "./services/ttsService";

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const unsubscribe = ttsService.subscribe((state) => {
      setIsPlaying(state.isPlaying);
    });
    return unsubscribe;
  }, []);

  // 当步骤改变时自动播放 TTS
  useEffect(() => {
    ttsService.play(steps[currentStep].tts);
    return () => ttsService.stop();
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

  const toggleTTS = () => {
    if (isPlaying) {
      ttsService.stop();
    } else {
      ttsService.play(steps[currentStep].tts);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col border border-slate-200">
        
        {/* Header */}
        <header className="h-16 border-b border-slate-200 px-6 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full tracking-wider">
              几何动点
            </span>
            <h1 className="text-lg font-bold text-slate-800">等角线四边形与面积最值探究</h1>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={toggleTTS}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium transition-colors"
            >
              {isPlaying ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isPlaying ? "停止讲解" : "重新讲解"}
            </button>
          </div>
        </header>

        {/* Main Content Area (Fixed Height: 570px) */}
        <main className="flex flex-col md:flex-row h-[570px] relative">
          {/* Left: Geometry SVG Area */}
          <div className="w-full md:w-[55%] h-full relative">
            <GeometrySVG step={currentStep} />
            <TTSSubtitles />
          </div>

          {/* Right: Step Explanation Area */}
          <div className="w-full md:w-[45%] h-full">
            <StepPanel steps={steps} currentStep={currentStep} />
          </div>
        </main>

        {/* Footer Controls */}
        <footer className="h-16 border-t border-slate-200 bg-white px-6 flex items-center justify-between shrink-0">
          <button
            onClick={handleRestart}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-medium text-sm transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            重新开始
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="flex items-center gap-1 px-4 py-2 rounded-lg font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 hover:bg-slate-100"
            >
              <ChevronLeft className="w-4 h-4" />
              上一步
            </button>
            <div className="text-sm font-medium text-slate-400 w-12 text-center">
              {currentStep + 1} / {steps.length}
            </div>
            <button
              onClick={handleNext}
              disabled={currentStep === steps.length - 1}
              className="flex items-center gap-1 px-5 py-2 rounded-lg font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
            >
              下一步
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </footer>

      </div>
    </div>
  );
}
