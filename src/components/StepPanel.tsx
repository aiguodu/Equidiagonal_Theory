import { motion } from "motion/react";
import { StepData } from "../data/steps";
import { cn } from "../lib/utils";

interface StepPanelProps {
  steps: StepData[];
  currentStep: number;
}

export default function StepPanel({ steps, currentStep }: StepPanelProps) {
  return (
    <div className="w-full h-full bg-slate-50 p-6 overflow-y-auto rounded-r-2xl border-l border-slate-200">
      <div className="space-y-6 pb-20">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isPast = index < currentStep;
          const isVisible = index <= currentStep;

          if (!isVisible) return null;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={cn(
                "relative pl-6 border-l-2 transition-colors duration-300",
                isActive ? "border-blue-500" : "border-slate-300"
              )}
            >
              {/* Timeline dot */}
              <div
                className={cn(
                  "absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 bg-white transition-colors duration-300",
                  isActive ? "border-blue-500" : "border-slate-300"
                )}
              />

              <div className={cn("space-y-3", !isActive && "opacity-60")}>
                <div className="flex items-center gap-2 text-slate-800 font-semibold">
                  <span className={cn("p-1.5 rounded-md", isActive ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500")}>
                    {step.icon}
                  </span>
                  <h3 className="text-lg">{step.title}</h3>
                </div>
                
                <p className="text-slate-600 font-medium">{step.desc}</p>
                
                {isActive && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"
                  >
                    {step.detail}
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
