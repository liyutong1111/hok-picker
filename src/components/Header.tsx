import React from 'react';

interface HeaderProps {
  onReset: () => void;
  onSwap: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReset, onSwap }) => {
  return (
    <header className="bg-game-darker border-b border-game-border px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">👑</span>
          <div>
            <h1 className="text-xl font-bold text-game-gold">王者荣耀 · 英雄选择助手</h1>
            <p className="text-xs text-game-text-dim">Counter-Pick · 胜率预测 · 出装推荐</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onSwap}
            className="px-3 py-1.5 text-sm border border-game-border rounded-lg
                       text-game-text hover:border-game-gold hover:text-game-gold
                       transition-all duration-200"
            title="交换红蓝方"
          >
            🔄 交换
          </button>
          <button
            onClick={onReset}
            className="px-3 py-1.5 text-sm border border-game-border rounded-lg
                       text-game-text hover:border-red-500 hover:text-red-400
                       transition-all duration-200"
            title="重置所有选择"
          >
            🗑 重置
          </button>
        </div>
      </div>
    </header>
  );
};
