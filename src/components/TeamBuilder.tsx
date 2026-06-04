import React from 'react';
import type { Hero } from '../types';
import { TeamPanel } from './TeamPanel';
import { HeroSelector } from './HeroSelector';
import { heroes } from '../data/heroes';

interface TeamBuilderProps {
  blueTeam: (Hero | null)[];
  redTeam: (Hero | null)[];
  currentUserSlot: { team: 'blue' | 'red'; index: number } | null;
  onSlotClick: (team: 'blue' | 'red', index: number) => void;
  onSlotRemove: (team: 'blue' | 'red', index: number) => void;
  onSelectHero: (hero: Hero) => void;
  onCloseSelector: () => void;
  onRandomFill: (team: 'blue' | 'red') => void;
}

export const TeamBuilder: React.FC<TeamBuilderProps> = ({
  blueTeam,
  redTeam,
  currentUserSlot,
  onSlotClick,
  onSlotRemove,
  onSelectHero,
  onCloseSelector,
  onRandomFill,
}) => {
  // 所有已被选择的英雄 ID
  const usedHeroIds = new Set([
    ...blueTeam.filter(Boolean).map(h => h!.id),
    ...redTeam.filter(Boolean).map(h => h!.id),
  ]);

  const selectedSlotTeam = currentUserSlot?.team === 'blue' ? 0 : 1;
  const selectedSlotIndex = currentUserSlot?.index ?? null;

  return (
    <div className="space-y-4">
      {/* 标题 */}
      <div className="text-center">
        <p className="text-game-text-dim text-sm">点击英雄槽位选择英雄，构建双方阵容</p>
      </div>

      {/* 双方阵容 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TeamPanel
          team={blueTeam}
          teamColor="blue"
          teamName="我方阵容 (蓝方)"
          onSlotClick={(index) => onSlotClick('blue', index)}
          onSlotRemove={(index) => onSlotRemove('blue', index)}
          selectedSlotIndex={currentUserSlot?.team === 'blue' ? currentUserSlot.index : null}
          onRandomFill={() => onRandomFill('blue')}
        />
        <TeamPanel
          team={redTeam}
          teamColor="red"
          teamName="敌方阵容 (红方)"
          onSlotClick={(index) => onSlotClick('red', index)}
          onSlotRemove={(index) => onSlotRemove('red', index)}
          selectedSlotIndex={currentUserSlot?.team === 'red' ? currentUserSlot.index : null}
          onRandomFill={() => onRandomFill('red')}
        />
      </div>

      {/* 英雄选择弹窗 */}
      {currentUserSlot && (
        <HeroSelector
          onSelect={onSelectHero}
          onClose={onCloseSelector}
          usedHeroIds={usedHeroIds}
          teamLabel={currentUserSlot.team === 'blue' ? '我方 (蓝方)' : '敌方 (红方)'}
        />
      )}
    </div>
  );
};
