import React from 'react';
import type { ScoredHero } from '../utils/counterPick';
import { ROLE_LABELS, ROLE_COLORS, ROLE_ICONS } from '../types';

interface RecommendationPanelProps {
  counterPicks: ScoredHero[];
  onSelectHero: (heroId: string) => void;
}

export const RecommendationPanel: React.FC<RecommendationPanelProps> = ({
  counterPicks,
  onSelectHero,
}) => {
  if (counterPicks.length === 0) return null;

  return (
    <div className="bg-game-panel border border-game-border rounded-xl p-4 animate-slide-up">
      <h3 className="text-sm font-bold text-game-gold mb-3 flex items-center gap-2">
        <span>🎯</span> 推荐反制英雄
        <span className="text-xs text-game-text-dim font-normal">
          （基于敌方阵容分析）
        </span>
      </h3>

      <div className="grid grid-cols-5 gap-2">
        {counterPicks.map(({ hero, score, reasons }) => (
          <button
            key={hero.id}
            onClick={() => onSelectHero(hero.id)}
            className="flex flex-col items-center p-2.5 rounded-lg
                       bg-game-dark hover:bg-game-gold/10 border border-game-border
                       hover:border-game-gold/40 transition-all duration-200
                       group cursor-pointer text-left"
          >
            {/* 排名分数 */}
            <div className="relative w-full flex justify-center mb-1">
              <span className="text-xl">{hero.icon || ROLE_ICONS[hero.role]}</span>
              <span className={`absolute -top-1 -right-1 text-xs font-bold px-1 rounded
                ${score >= 5 ? 'bg-green-600' : score >= 2 ? 'bg-yellow-600' : 'bg-gray-600'}`}>
                {score > 0 ? '+' : ''}{score}
              </span>
            </div>

            <span className="text-xs font-bold text-game-text group-hover:text-game-gold truncate w-full text-center">
              {hero.name}
            </span>

            <span
              className="text-[10px] px-1 rounded mt-0.5"
              style={{ color: ROLE_COLORS[hero.role] }}
            >
              {ROLE_LABELS[hero.role]}
            </span>

            {/* 推荐理由 */}
            {reasons.length > 0 && (
              <div className="mt-1.5 pt-1.5 border-t border-game-border w-full">
                {reasons.slice(0, 2).map((r, i) => (
                  <p key={i} className="text-[9px] text-game-text-dim leading-tight">
                    • {r}
                  </p>
                ))}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
