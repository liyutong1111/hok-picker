import React, { useState, useMemo } from 'react';
import type { Hero, HeroRole } from '../types';
import { heroes } from '../data/heroes';
import { ROLE_LABELS, ROLE_COLORS, ROLE_ICONS } from '../types';

interface HeroSelectorProps {
  onSelect: (hero: Hero) => void;
  onClose: () => void;
  usedHeroIds: Set<string>;
  teamLabel: string;
}

const ALL_ROLES: { key: HeroRole | 'all'; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'tank', label: '坦克' },
  { key: 'warrior', label: '战士' },
  { key: 'assassin', label: '刺客' },
  { key: 'mage', label: '法师' },
  { key: 'marksman', label: '射手' },
  { key: 'support', label: '辅助' },
];

export const HeroSelector: React.FC<HeroSelectorProps> = ({
  onSelect,
  onClose,
  usedHeroIds,
  teamLabel,
}) => {
  const [activeRole, setActiveRole] = useState<HeroRole | 'all'>('all');
  const [search, setSearch] = useState('');

  const filteredHeroes = useMemo(() => {
    let result = heroes.filter(h => !usedHeroIds.has(h.id));

    if (activeRole !== 'all') {
      result = result.filter(h => h.role === activeRole);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(h => h.name.includes(q) || h.title.includes(q));
    }

    return result;
  }, [activeRole, search, usedHeroIds]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
         onClick={onClose}>
      <div
        className="bg-game-panel border border-game-border rounded-xl w-[500px] max-h-[600px]
                   flex flex-col shadow-2xl animate-slide-up mx-4"
        onClick={e => e.stopPropagation()}
      >
        {/* 头部 */}
        <div className="flex items-center justify-between p-4 border-b border-game-border">
          <h3 className="text-lg font-bold text-game-gold">选择英雄 - {teamLabel}</h3>
          <button onClick={onClose}
                  className="text-game-text-dim hover:text-game-text text-xl leading-none">
            ✕
          </button>
        </div>

        {/* 搜索框 */}
        <div className="px-4 pt-3">
          <input
            type="text"
            placeholder="搜索英雄名称..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full px-3 py-2 bg-game-dark border border-game-border rounded-lg
                       text-game-text placeholder-game-text-dim text-sm
                       focus:outline-none focus:border-game-gold transition-colors"
          />
        </div>

        {/* 角色筛选 */}
        <div className="flex gap-1 px-4 pt-3 pb-1 overflow-x-auto">
          {ALL_ROLES.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveRole(key)}
              className={`px-2.5 py-1 text-xs rounded-full whitespace-nowrap transition-all
                ${activeRole === key
                  ? 'bg-game-gold text-game-dark font-bold'
                  : 'bg-game-dark text-game-text-dim hover:text-game-text border border-game-border'
                }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* 英雄列表 */}
        <div className="flex-1 overflow-y-auto p-4">
          {filteredHeroes.length === 0 ? (
            <div className="text-center text-game-text-dim py-8 text-sm">
              没有匹配的英雄
            </div>
          ) : (
            <div className="grid grid-cols-5 gap-2">
              {filteredHeroes.map(hero => (
                <button
                  key={hero.id}
                  onClick={() => onSelect(hero)}
                  className="flex flex-col items-center p-2 rounded-lg
                             bg-game-dark hover:bg-game-gold/10 border border-transparent
                             hover:border-game-gold/30 transition-all duration-200
                             group cursor-pointer"
                >
                  <span className="text-2xl mb-1">{hero.icon || ROLE_ICONS[hero.role]}</span>
                  <span className="text-xs font-medium text-game-text group-hover:text-game-gold truncate w-full text-center">
                    {hero.name}
                  </span>
                  <span
                    className="text-[10px] px-1 rounded"
                    style={{ color: ROLE_COLORS[hero.role] }}
                  >
                    {ROLE_LABELS[hero.role]}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
