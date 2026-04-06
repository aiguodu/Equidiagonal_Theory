import { motion, AnimatePresence } from "motion/react";

interface GeometrySVGProps {
  step: number;
}

export default function GeometrySVG({ step }: GeometrySVGProps) {
  // SVG 坐标系点位定义 (Math -> SVG, Scale = 40)
  const pts = {
    B: { x: 40, y: 350 },
    C: { x: 200, y: 350 },
    E: { x: 120, y: 211.44 },
    D: { x: 280, y: 211.44 },
    A: { x: 200, y: 72.88 },
    O: { x: 200, y: 211.44 },
    // Step 4 动点
    M: { x: 200, y: 171.44 },
    N: { x: 269.28, y: 211.44 },
    P: { x: 234.64, y: 191.44 },
    // Step 5 最远点
    P_max: { x: 230.24, y: 185.24 },
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-white relative overflow-hidden rounded-l-2xl">
      <svg viewBox="0 0 400 400" className="w-full h-full max-w-[400px] max-h-[400px]">
        {/* 基础图形 (Step 1+) */}
        <g stroke="#334155" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* 梯形 ABCD 外框 */}
          <motion.polygon 
            points={`${pts.A.x},${pts.A.y} ${pts.B.x},${pts.B.y} ${pts.C.x},${pts.C.y} ${pts.D.x},${pts.D.y}`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1 }}
          />
          {/* 内部连线 */}
          <motion.line x1={pts.E.x} y1={pts.E.y} x2={pts.C.x} y2={pts.C.y} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.5 }} />
          <motion.line x1={pts.A.x} y1={pts.A.y} x2={pts.C.x} y2={pts.C.y} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.8 }} />
          <motion.line x1={pts.D.x} y1={pts.D.y} x2={pts.E.x} y2={pts.E.y} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 1.1 }} />
        </g>

        {/* 顶点标签 */}
        <g className="text-sm font-serif italic fill-slate-700" style={{ userSelect: 'none' }}>
          <text x={pts.A.x} y={pts.A.y - 10} textAnchor="middle">A</text>
          <text x={pts.B.x - 15} y={pts.B.y + 5}>B</text>
          <text x={pts.C.x + 10} y={pts.C.y + 5}>C</text>
          <text x={pts.D.x + 10} y={pts.D.y + 5}>D</text>
          <text x={pts.E.x - 15} y={pts.E.y - 5}>E</text>
          <text x={pts.O.x + 5} y={pts.O.y - 5}>O</text>
        </g>

        {/* Step 3: 剖析基础图形 (高亮菱形和等边三角形) */}
        <AnimatePresence>
          {step >= 2 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* 菱形 AECD 高亮 */}
              <polygon 
                points={`${pts.A.x},${pts.A.y} ${pts.E.x},${pts.E.y} ${pts.C.x},${pts.C.y} ${pts.D.x},${pts.D.y}`}
                fill="rgba(59, 130, 246, 0.1)"
              />
              {/* 等边三角形 BCE 高亮 */}
              <polygon 
                points={`${pts.B.x},${pts.B.y} ${pts.C.x},${pts.C.y} ${pts.E.x},${pts.E.y}`}
                fill="rgba(16, 185, 129, 0.1)"
              />
              {/* 直角符号 */}
              <polyline 
                points={`${pts.O.x},${pts.O.y - 10} ${pts.O.x + 10},${pts.O.y - 10} ${pts.O.x + 10},${pts.O.y}`}
                stroke="#ef4444" strokeWidth="1.5" fill="none"
              />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Step 4: 探究动点 P 轨迹 */}
        <AnimatePresence>
          {step >= 3 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* 动点 M, N, P 及连线 */}
              <motion.line 
                x1={pts.M.x} y1={pts.M.y} x2={pts.N.x} y2={pts.N.y} 
                stroke="#10b981" strokeWidth="2"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }}
              />
              <motion.line 
                x1={pts.O.x} y1={pts.O.y} x2={pts.P.x} y2={pts.P.y} 
                stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.5 }}
              />
              <circle cx={pts.M.x} cy={pts.M.y} r="3" fill="#10b981" />
              <circle cx={pts.N.x} cy={pts.N.y} r="3" fill="#10b981" />
              <circle cx={pts.P.x} cy={pts.P.y} r="3" fill="#ef4444" />
              <text x={pts.M.x - 15} y={pts.M.y + 5} className="text-xs font-serif italic fill-emerald-600">M</text>
              <text x={pts.N.x + 5} y={pts.N.y - 5} className="text-xs font-serif italic fill-emerald-600">N</text>
              <text x={pts.P.x + 5} y={pts.P.y - 5} className="text-xs font-serif italic fill-red-500">P</text>

              {/* 轨迹圆 */}
              <motion.circle 
                cx={pts.O.x} cy={pts.O.y} r="40" 
                stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 4" fill="none"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, delay: 1 }}
              />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Step 5: 求解最大面积 */}
        <AnimatePresence>
          {step >= 4 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* 连线 BO 并延长至 P_max */}
              <motion.line 
                x1={pts.B.x} y1={pts.B.y} x2={pts.P_max.x} y2={pts.P_max.y} 
                stroke="#ef4444" strokeWidth="2"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }}
              />
              <circle cx={pts.P_max.x} cy={pts.P_max.y} r="4" fill="#ef4444" />
              <text x={pts.P_max.x + 8} y={pts.P_max.y} className="text-xs font-serif italic fill-red-500">P'</text>
            </motion.g>
          )}
        </AnimatePresence>

      </svg>
    </div>
  );
}
