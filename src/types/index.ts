// 英雄职业
export type HeroRole = 'tank' | 'warrior' | 'assassin' | 'mage' | 'marksman' | 'support';

// 装备类型
export type ItemType = 'attack' | 'defense' | 'magic' | 'movement' | 'support' | 'jungle';

// 装备
export interface Item {
  id: string;
  name: string;
  type: ItemType;
  tier: 1 | 2 | 3;
  stats: string;
  description: string;
  buildFrom?: string[];
  price?: number;
}

// 出装方案
export interface ItemBuild {
  name: string;
  description: string;
  coreItems: string[];      // 核心装备 ID
  boots: string[];           // 鞋子选择 ID
  situational: string[];     // 根据局势可选出装 ID
  playstyle: 'standard' | 'aggressive' | 'defensive';
}

// 英雄
export interface Hero {
  id: string;
  name: string;
  title: string;
  role: HeroRole;
  difficulty: 1 | 2 | 3;
  strongAgainst: string[];   // 克制这些英雄
  weakAgainst: string[];     // 被这些英雄克制
  goodWith: string[];        // 与这些英雄搭配好
  builds: ItemBuild[];
  damageType: 'physical' | 'magic' | 'mixed';
}

// 阵容状态
export interface TeamState {
  blueTeam: (Hero | null)[];   // 我方 (蓝方) 5个位置
  redTeam: (Hero | null)[];    // 敌方 (红方) 5个位置
  currentUserSlot: { team: 'blue' | 'red'; index: number } | null;
}

// 位置标签
export const POSITION_LABELS = ['对抗路', '打野', '中路', '发育路', '游走'];

// 职业中文名
export const ROLE_LABELS: Record<HeroRole, string> = {
  tank: '坦克',
  warrior: '战士',
  assassin: '刺客',
  mage: '法师',
  marksman: '射手',
  support: '辅助',
};

// 职业颜色
export const ROLE_COLORS: Record<HeroRole, string> = {
  tank: '#3b82f6',
  warrior: '#f59e0b',
  assassin: '#ef4444',
  mage: '#8b5cf6',
  marksman: '#22c55e',
  support: '#06b6d4',
};

// 职业默认图标
export const ROLE_ICONS: Record<HeroRole, string> = {
  tank: '🛡️',
  warrior: '⚔️',
  assassin: '🗡️',
  mage: '🔮',
  marksman: '🏹',
  support: '💚',
};
