import { BookOpen, Target, Shapes, Compass, Maximize } from "lucide-react";
import { ReactNode } from "react";

export interface StepData {
  title: string;
  icon: ReactNode;
  desc: string;
  detail: ReactNode;
  tts: string;
}

export const steps: StepData[] = [
  {
    title: "第一步：解题思路",
    icon: <BookOpen className="w-5 h-5" />,
    desc: "理解新定义，剖析基础图形，探究动点轨迹，最后转化为最值问题。",
    detail: (
      <div className="space-y-2 text-sm text-slate-600">
        <p>本题是一道经典的几何综合题，解题核心分为四步：</p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>理解“等角线四边形”的新定义及其面积最值条件。</li>
          <li>剖析基础图形，发现隐藏的菱形和等边三角形。</li>
          <li>利用直角三角形斜边中线性质，找出动点 P 的轨迹。</li>
          <li>将四边形面积最值转化为对角线线段的最值问题。</li>
        </ol>
      </div>
    ),
    tts: "同学们好，今天我们来看一道非常经典的几何综合题。这道题引入了一个新概念‘等角线四边形’，并结合了动点轨迹和最值问题。我们的解题思路是：先吃透新定义，然后剖析基础图形的性质，接着利用直角三角形斜边中线的性质找出动点P的轨迹，最后将面积最值转化为线段最值问题。我们一步步来。",
  },
  {
    title: "第二步：理解“等角线四边形”",
    icon: <Target className="w-5 h-5" />,
    desc: "对角线相交且相等的四边形。面积最大值为 1/2 a²。",
    detail: (
      <div className="space-y-2 text-sm text-slate-600">
        <p><strong>(1) 概念辨析：</strong></p>
        <p>在“平行四边形、正方形、菱形”中，只有正方形的对角线一定相等，所以填 <strong>正方形</strong>。</p>
        <p><strong>(2) 面积最值：</strong></p>
        <p>四边形面积公式：S = ½ × AC × BD × sinθ</p>
        <p>∵ AC = BD = a</p>
        <p>∴ S = ½ a² sinθ ≤ ½ a²</p>
        <p>当对角线互相垂直 (sinθ = 1) 时，面积取得最大值 <strong>½ a²</strong>。</p>
      </div>
    ),
    tts: "首先看第一问，什么是等角线四边形？题目定义得很清楚，对角线相交且相等的四边形。在平行四边形、正方形、菱形中，只有正方形的对角线一定是相等的。第二问，如果对角线长为a，面积最大值是多少？四边形面积等于对角线乘积的一半乘以夹角的正弦值，所以当对角线垂直时面积最大，最大值为二分之一a的平方。",
  },
  {
    title: "第三步：剖析基础图形",
    icon: <Shapes className="w-5 h-5" />,
    desc: "证明 AECD 为菱形，△BCE 为等边三角形。",
    detail: (
      <div className="space-y-2 text-sm text-slate-600">
        <p><strong>(3) 基础图形分析：</strong></p>
        <p>∵ AB ∥ CD, AB = 8, AD = CD = 4, E为AB中点</p>
        <p>∴ AE = 4, 且 AE ∥ CD</p>
        <p>∴ 四边形AECD为平行四边形</p>
        <p>又∵ AD = CD</p>
        <p>∴ AECD为 <strong>菱形</strong> ∴ <strong>AC ⊥ DE</strong></p>
        <p>在 △BCE 中, BE = 4, CE = AD = 4, ∠B = 60°</p>
        <p>∴ <strong>△BCE 为等边三角形</strong></p>
      </div>
    ),
    tts: "接下来看第三问的核心图形。已知AB平行于CD，AB等于8，AD和CD都等于4，E是AB中点。所以AE等于4，且平行且等于CD。这就说明四边形AECD是一个平行四边形。又因为AD等于CD，所以它是一个菱形！菱形的对角线互相垂直，所以AC垂直于DE。另外，三角形BCE中，BE等于4，CE也等于4，加上角B是60度，所以它是一个等边三角形。",
  },
  {
    title: "第四步：探究动点 P 的轨迹",
    icon: <Compass className="w-5 h-5" />,
    desc: "利用直角三角形斜边中线性质，确定 P 点轨迹为圆。",
    detail: (
      <div className="space-y-2 text-sm text-slate-600">
        <p><strong>探究 P 点轨迹：</strong></p>
        <p>∵ AC ⊥ DE ∴ ∠MON = 90°</p>
        <p>在 Rt△MON 中，P为斜边MN中点，且 MN = 2</p>
        <p>∴ OP = ½ MN = 1</p>
        <p>由于 O 是定点，OP 长度恒定为 1</p>
        <p>∴ <strong>点 P 的轨迹是以 O 为圆心，1 为半径的圆。</strong></p>
      </div>
    ),
    tts: "现在我们来看动点。M在AC上，N在DE上，线段MN长度始终为2。P是MN的中点。大家注意到了吗？因为AC垂直于DE，所以三角形MON是一个直角三角形。在直角三角形中，斜边上的中线等于斜边的一半。所以OP的长度恒等于MN的一半，也就是1。这意味着，点P的轨迹是一个以O为圆心，半径为1的圆！",
  },
  {
    title: "第五步：求解最大面积",
    icon: <Maximize className="w-5 h-5" />,
    desc: "将面积最值转化为线段 BP 的最值问题。",
    detail: (
      <div className="space-y-2 text-sm text-slate-600">
        <p><strong>计算最大面积：</strong></p>
        <p>等角线四边形BCPQ面积 S ≤ ½ BP²</p>
        <p>当 B, O, P 三点共线时，BP取得最大值：BP_max = BO + OP</p>
        <p>在 △BOE 中，OE = 2, BE = 4, ∠OEB = 120°</p>
        <p>由余弦定理得：BO² = 2² + 4² - 2×2×4×cos120° = 28</p>
        <p>∴ BO = 2√7</p>
        <p>∴ BP_max = 2√7 + 1</p>
        <p>∴ <strong>S_max = ½ (2√7 + 1)² = (29 + 4√7) / 2</strong></p>
      </div>
    ),
    tts: "最后一步，求等角线四边形BCPQ面积的最大值。根据第二问的结论，它的最大面积等于对角线BP平方的一半。要让面积最大，BP就要最长。点P在圆O上，点B是定点，所以当B、O、P三点共线时，BP取得最大值，等于BO加上半径1。在三角形BOE中通过余弦定理，我们可以算出BO的长度为2倍根号7。所以BP的最大值就是2倍根号7加1。最终算出最大面积为二分之二十九加四倍根号7。这道题就完美解决了！",
  }
];
