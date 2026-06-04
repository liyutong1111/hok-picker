import React from 'react';
import type { Hero } from '../types';
import { ROLE_LABELS, ROLE_COLORS, ROLE_ICONS } from '../types';

interface PositionSlotProps {
  hero: Hero | null;
  positionIndex: number;
  positionLabel: string;
  teamColor: 'blue' | 'red';
  isSelected: boolean;
  onClick: () => void;
  onRemove?: () => void;
}

const TEAM_BORDER_COLORS = {
  blue: 'border-blue-600/50 hover:border-blue-400',
  red: 'border-red-700/50 hover:border-red-400',
};

const TEAM_BG_HOVER = {
  blue: 'hover:bg-blue-900/20',
  red: 'hover:bg-red-900/20',
};

export const PositionSlot: React.FC<PositionSlotProps> = ({
  hero,
  positionLabel,
  teamColor,
  isSelected,
  onClick,
  onRemove,
}) => {
  const borderColor = isSelected ? 'border-game-gold slot-glow' : TEAM_BORDER_COLORS[teamColor];

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        onClick={onClick}
        className={`w-16 h-16 rounded-xl border-2 ${borderColor}
                    bg-game-dark flex flex-col items-center justify-center
                    transition-all duration-200 ${TEAM_BG_HOVER[teamColor]}
                    relative group cursor-pointer`}
      >
        {hero ? (
          <>
            <span className="text-xl">{hero.icon || ROLE_ICONS[hero.role]}</span>
            <span className="text-[10px] text-game-text font-medium truncate w-14 text-center">
              {hero.name}
            </span>
            {/* 删除按钮 */}
            {onRemove && (
              <button
                onClick={(e) => { e.stopPropagation(); onRemove(); }}
                className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 rounded-full
                           text-white text-xs flex items-center justify-center
                           opacity-0 group-hover:opacity-100 transition-opacity
                           hover:bg-red-600"
              >
                ✕
              </button>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center text-game-text-dim">
            <span className="text-lg">+</span>
            <span className="text-[9px] mt-0.5">{positionLabel}</span>
          </div>
        )}
      </button>

      {/* 职业标签 */}
      {hero && (
        <span
          className="text-[10px] px-1.5 py-0.5 rounded-full bg-game-dark"
          style={{ color: ROLE_COLORS[hero.role] }}
        >
          {ROLE_LABELS[hero.role]}
        </span>
      )}

      {/* 位置标签 */}
      {!hero && (
        <span className="text-[10px] text-game-text-dim">{positionLabel}</span>
      )}
    </div>
  );
};
