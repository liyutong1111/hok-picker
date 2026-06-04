import React from 'react';
import type { Hero } from '../types';
import { POSITION_LABELS } from '../types';
import { PositionSlot } from './PositionSlot';

interface TeamPanelProps {
  team: (Hero | null)[];
  teamColor: 'blue' | 'red';
  teamName: string;
  onSlotClick: (index: number) => void;
  onSlotRemove: (index: number) => void;
  selectedSlotIndex: number | null;
  onRandomFill: () => void;
}

const TEAM_HEADER_STYLES = {
  blue: 'from-blue-900/30 to-transparent border-blue-600/30',
  red: 'from-red-900/30 to-transparent border-red-700/30',
};

const TEAM_LABEL_STYLES = {
  blue: 'text-blue-400',
  red: 'text-red-400',
};

export const TeamPanel: React.FC<TeamPanelProps> = ({
  team,
  teamColor,
  teamName,
  onSlotClick,
  onSlotRemove,
  selectedSlotIndex,
  onRandomFill,
}) => {
  const filledCount = team.filter(Boolean).length;

  return (
    <div className={`bg-game-panel border border-game-border rounded-xl overflow-hidden`}>
      {/* 标题栏 */}
      <div className={`bg-gradient-to-r ${TEAM_HEADER_STYLES[teamColor]}
                      px-4 py-2.5 border-b border-game-border flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <span className={`text-lg font-bold ${TEAM_LABEL_STYLES[teamColor]}`}>
            {teamColor === 'blue' ? '🔵' : '🔴'} {teamName}
          </span>
          <span className="text-xs text-game-text-dim">
            {filledCount}/5 已选
          </span>
        </div>
        <button
          onClick={onRandomFill}
          className="text-xs px-2 py-1 rounded bg-game-dark text-game-text-dim
                     hover:text-game-gold border border-game-border hover:border-game-gold/50
                     transition-all"
        >
          🎲 随机填充
        </button>
      </div>

      {/* 英雄槽位 */}
      <div className="flex justify-center gap-3 p-4">
        {team.map((hero, index) => (
          <PositionSlot
            key={`${teamColor}-${index}`}
            hero={hero}
            positionIndex={index}
            positionLabel={POSITION_LABELS[index]}
            teamColor={teamColor}
            isSelected={selectedSlotIndex === index}
            onClick={() => onSlotClick(index)}
            onRemove={hero ? () => onSlotRemove(index) : undefined}
          />
        ))}
      </div>

      {/* 位置说明 */}
      <div className="flex justify-center gap-3 px-4 pb-3">
        {POSITION_LABELS.map((label, i) => (
          <span key={i} className="text-[10px] text-game-text-dim w-16 text-center">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
};
