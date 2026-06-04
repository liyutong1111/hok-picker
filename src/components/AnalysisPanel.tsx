import React from 'react';
import type { Hero } from '../types';
import type { WinRateResult } from '../utils/winRate';
import type { BuildRecommendation } from '../utils/itemBuild';
import { WinRateGauge } from './WinRateGauge';
import { ItemBuildDisplay } from './ItemBuildDisplay';

interface AnalysisPanelProps {
  winRateResult: WinRateResult | null;
  buildRecommendation: BuildRecommendation | null;
  selectedHero: Hero | null;
  bothTeamsFull: boolean;
}

export const AnalysisPanel: React.FC<AnalysisPanelProps> = ({
  winRateResult,
  buildRecommendation,
  selectedHero,
  bothTeamsFull,
}) => {
  // 需要在双方都有至少一人选择时才显示
  if (!winRateResult) {
    return (
      <div className="bg-game-panel border border-game-border rounded-xl p-6 text-center">
        <p className="text-game-text-dim text-sm">
          👆 请先在双方阵容中选择英雄，系统将自动分析胜率并推荐出装
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-slide-up">
      {/* 分析标题 */}
      <div className="text-center">
        <h2 className="text-lg font-bold text-game-gold">📋 阵容分析</h2>
        {bothTeamsFull && (
          <span className="text-xs text-green-400">✓ 双方阵容已完整</span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* 胜率预测 */}
        <WinRateGauge result={winRateResult} />

        {/* 出装推荐 */}
        {buildRecommendation && selectedHero && (
          <ItemBuildDisplay
            recommendation={buildRecommendation}
            heroName={selectedHero.name}
          />
        )}

        {/* 未选择英雄时的提示 */}
        {!selectedHero && (
          <div className="bg-game-panel border border-game-border rounded-xl p-6
                          flex items-center justify-center">
            <p className="text-game-text-dim text-sm">
              💡 在我方阵容中点击选择一个英雄，即可查看该英雄的推荐出装
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
