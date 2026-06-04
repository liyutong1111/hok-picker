import React from 'react';
import type { WinRateResult } from '../utils/winRate';

interface WinRateGaugeProps {
  result: WinRateResult;
}

export const WinRateGauge: React.FC<WinRateGaugeProps> = ({ result }) => {
  const { winRate, breakdown, insights } = result;

  // 环形图参数
  const size = 120;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (winRate / 100) * circumference;

  const getWinRateColor = (rate: number) => {
    if (rate >= 65) return '#22c55e';
    if (rate >= 55) return '#84cc16';
    if (rate >= 45) return '#eab308';
    if (rate >= 35) return '#f97316';
    return '#ef4444';
  };

  const getWinRateLabel = (rate: number) => {
    if (rate >= 65) return '大优势';
    if (rate >= 55) return '小优';
    if (rate >= 45) return '均势';
    if (rate >= 35) return '略劣';
    return '劣势';
  };

  const color = getWinRateColor(winRate);

  return (
    <div className="bg-game-panel border border-game-border rounded-xl p-4">
      <h3 className="text-sm font-bold text-game-gold mb-4 flex items-center gap-2">
        <span>📊</span> 胜率预测
      </h3>

      <div className="flex flex-col items-center">
        {/* 环形图 */}
        <div className="relative" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="transform -rotate-90">
            {/* 背景圆环 */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#1e293b"
              strokeWidth={strokeWidth}
            />
            {/* 进度圆环 */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="gauge-circle"
            />
          </svg>
          {/* 中心文字 */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold" style={{ color }}>
              {winRate}%
            </span>
            <span className="text-xs" style={{ color }}>
              {getWinRateLabel(winRate)}
            </span>
          </div>
        </div>

        {/* 分项数据 */}
        <div className="w-full mt-4 space-y-1.5">
          <BreakdownBar label="基础" value={breakdown.base} max={100} color="#64748b" />
          <BreakdownBar
            label="克制差"
            value={breakdown.counterDiff + 50}
            max={100}
            color={breakdown.counterDiff >= 0 ? '#22c55e' : '#ef4444'}
            showDiff
            diff={breakdown.counterDiff}
          />
          <BreakdownBar
            label="阵容平衡"
            value={breakdown.roleBalance + 50}
            max={100}
            color={breakdown.roleBalance >= 0 ? '#22c55e' : '#ef4444'}
          />
          <BreakdownBar
            label="搭配加成"
            value={breakdown.synergyBonus + 50}
            max={100}
            color="#8b5cf6"
          />
          <BreakdownBar
            label="伤害均衡"
            value={breakdown.damageBalance + 50}
            max={100}
            color={breakdown.damageBalance >= 0 ? '#06b6d4' : '#ef4444'}
          />
        </div>

        {/* 分析洞察 */}
        {insights.length > 0 && (
          <div className="w-full mt-4 pt-3 border-t border-game-border">
            <p className="text-xs text-game-text-dim mb-2">📝 分析洞察</p>
            <ul className="space-y-1">
              {insights.map((insight, i) => (
                <li key={i} className="text-xs text-game-text flex items-start gap-1">
                  <span className="text-game-gold mt-0.5">•</span>
                  {insight}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

// 分项进度条
const BreakdownBar: React.FC<{
  label: string;
  value: number;
  max: number;
  color: string;
  showDiff?: boolean;
  diff?: number;
}> = ({ label, value, max, color, showDiff, diff }) => (
  <div className="flex items-center gap-2">
    <span className="text-[10px] text-game-text-dim w-14 text-right shrink-0">
      {label}
    </span>
    <div className="flex-1 h-1.5 bg-game-dark rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{
          width: `${Math.max(0, Math.min(100, (value / max) * 100))}%`,
          backgroundColor: color,
        }}
      />
    </div>
    {showDiff && diff !== undefined && (
      <span className={`text-[10px] w-8 ${diff >= 0 ? 'text-green-400' : 'text-red-400'}`}>
        {diff >= 0 ? '+' : ''}{diff}%
      </span>
    )}
  </div>
);
