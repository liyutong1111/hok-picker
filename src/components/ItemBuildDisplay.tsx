import React from 'react';
import type { BuildRecommendation } from '../utils/itemBuild';

interface ItemBuildDisplayProps {
  recommendation: BuildRecommendation;
  heroName: string;
}

export const ItemBuildDisplay: React.FC<ItemBuildDisplayProps> = ({
  recommendation,
  heroName,
}) => {
  const { build, coreItems, boots, situational, notes } = recommendation;

  return (
    <div className="bg-game-panel border border-game-border rounded-xl p-4">
      <h3 className="text-sm font-bold text-game-gold mb-3 flex items-center gap-2">
        <span>🛡️</span> {heroName} 推荐出装
      </h3>

      {/* 出装方案名称 */}
      <div className="flex items-center gap-2 mb-3">
        <span className="px-2 py-0.5 text-xs rounded bg-game-gold/20 text-game-gold">
          {build.name}
        </span>
        <span className={`px-2 py-0.5 text-xs rounded
          ${build.playstyle === 'aggressive' ? 'bg-red-500/20 text-red-400' :
            build.playstyle === 'defensive' ? 'bg-blue-500/20 text-blue-400' :
            'bg-gray-500/20 text-gray-400'}`}>
          {build.playstyle === 'aggressive' ? '进攻型' :
           build.playstyle === 'defensive' ? '防守型' : '均衡型'}
        </span>
      </div>

      <p className="text-xs text-game-text-dim mb-3">{build.description}</p>

      {/* 核心装备 */}
      <div className="mb-3">
        <p className="text-xs text-game-text-dim mb-1.5">🔶 核心装备</p>
        <div className="flex flex-wrap gap-1.5">
          {coreItems.map(item => (
            <ItemTag key={item.id} item={item} highlight />
          ))}
        </div>
      </div>

      {/* 鞋子选择 */}
      <div className="mb-3">
        <p className="text-xs text-game-text-dim mb-1.5">👢 鞋子选择</p>
        <div className="flex flex-wrap gap-1.5">
          {boots.map(item => (
            <ItemTag key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* 情景装备 */}
      <div className="mb-3">
        <p className="text-xs text-game-text-dim mb-1.5">🔧 情景装备（按局势选择）</p>
        <div className="flex flex-wrap gap-1.5">
          {situational.map(item => (
            <ItemTag key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* 装备提示 */}
      {notes.length > 0 && (
        <div className="pt-3 border-t border-game-border">
          {notes.map((note, i) => (
            <p key={i} className="text-xs text-yellow-400/80 flex items-start gap-1">
              <span>💡</span> {note}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

// 装备标签
const ItemTag: React.FC<{
  item: { id: string; name: string; stats: string; description: string; type: string };
  highlight?: boolean;
}> = ({ item, highlight }) => {
  const typeColors: Record<string, string> = {
    attack: 'border-orange-500/50 bg-orange-500/10',
    defense: 'border-blue-500/50 bg-blue-500/10',
    magic: 'border-purple-500/50 bg-purple-500/10',
    movement: 'border-cyan-500/50 bg-cyan-500/10',
    support: 'border-green-500/50 bg-green-500/10',
    jungle: 'border-yellow-500/50 bg-yellow-500/10',
  };

  return (
    <div
      className={`px-2.5 py-1.5 rounded-lg border text-xs
        ${highlight ? 'border-game-gold/50 bg-game-gold/10' : typeColors[item.type] || 'border-game-border bg-game-dark'}
        transition-all hover:scale-105 cursor-default group relative`}
      title={`${item.stats}\n${item.description}`}
    >
      <span className={`font-medium ${highlight ? 'text-game-gold' : 'text-game-text'}`}>
        {item.name}
      </span>
    </div>
  );
};
