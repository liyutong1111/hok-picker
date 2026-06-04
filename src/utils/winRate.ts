import type { Hero, HeroRole } from '../types';

export interface WinRateResult {
  winRate: number;
  breakdown: {
    base: number;
    counterDiff: number;
    roleBalance: number;
    synergyBonus: number;
    damageBalance: number;
  };
  insights: string[];
}

/**
 * 预测蓝方（我方）胜率
 */
export function predictWinRate(
  blueTeam: (Hero | null)[],
  redTeam: (Hero | null)[]
): WinRateResult {
  const blueHeroes = blueTeam.filter(Boolean) as Hero[];
  const redHeroes = redTeam.filter(Boolean) as Hero[];

  const base = 50;

  // 1. 个体克制计算
  let counterDiff = 0;
  const counterDetails: string[] = [];

  for (const blue of blueHeroes) {
    for (const red of redHeroes) {
      if (blue.strongAgainst.includes(red.id)) {
        counterDiff += 4;
        counterDetails.push(`${blue.name} 克制 ${red.name}`);
      }
      if (blue.weakAgainst.includes(red.id)) {
        counterDiff -= 4;
        counterDetails.push(`${blue.name} 被 ${red.name} 克制`);
      }
    }
  }
  counterDiff = clamp(counterDiff, -20, 20);

  // 2. 阵容平衡
  const blueRoles = new Set(blueHeroes.map(h => h.role));
  const redRoles = new Set(redHeroes.map(h => h.role));

  const roleBalance = (() => {
    const blueRoleCount = blueRoles.size;
    const redRoleCount = redRoles.size;
    if (blueRoleCount >= 4 && redRoleCount >= 4) return 0;
    if (blueRoleCount >= 4) return 5;
    if (redRoleCount >= 4) return -5;
    return 0;
  })();

  // 3. 搭配加成
  let synergyBonus = 0;
  for (let i = 0; i < blueHeroes.length; i++) {
    for (let j = i + 1; j < blueHeroes.length; j++) {
      if (blueHeroes[i].goodWith.includes(blueHeroes[j].id)) {
        synergyBonus += 2;
      }
    }
  }
  synergyBonus = clamp(synergyBonus, 0, 8);

  // 4. 伤害类型平衡
  const bluePhysical = blueHeroes.filter(h => h.damageType === 'physical').length;
  const blueMagic = blueHeroes.filter(h => h.damageType === 'magic').length;
  const blueMixed = blueHeroes.filter(h => h.damageType === 'mixed').length;

  let damageBalance = 0;
  // 理想比例：至少2物理 + 2法术/混伤
  if (bluePhysical >= 2 && (blueMagic + blueMixed) >= 2) {
    damageBalance += 3; // 伤害类型均衡
  } else if (bluePhysical === 5 || blueMagic === 5) {
    damageBalance -= 5; // 全是同一种伤害类型容易被针对
  }

  const totalWinRate = clamp(
    base + counterDiff + roleBalance + synergyBonus + damageBalance,
    5,
    95
  );

  // 生成洞察
  const insights: string[] = [];

  if (counterDiff > 8) {
    insights.push('我方在英雄克制上占优');
  } else if (counterDiff < -8) {
    insights.push('我方在英雄克制上处于劣势');
  }

  if (blueRoles.size >= 5) {
    insights.push('我方阵容职业齐全，搭配合理');
  } else if (blueHeroes.length >= 4 && blueRoles.size < 3) {
    insights.push('我方阵容职业重叠较多，建议调整');
  }

  if (synergyBonus >= 4) {
    insights.push('我方英雄之间有良好的搭配效果');
  }

  if (damageBalance < 0) {
    insights.push('我方伤害类型单一，容易被针对性出装');
  } else if (damageBalance > 0) {
    insights.push('我方伤害类型均衡，敌方难以防守');
  }

  const blueMissingRoles = getMissingRoles(blueRoles);
  if (blueMissingRoles.length > 0 && blueHeroes.length < 5) {
    insights.push(`建议补充${blueMissingRoles.map(r => ROLE_NAMES[r]).join('、')}`);
  }

  return {
    winRate: totalWinRate,
    breakdown: {
      base,
      counterDiff,
      roleBalance,
      synergyBonus,
      damageBalance,
    },
    insights,
  };
}

const ROLE_NAMES: Record<HeroRole, string> = {
  tank: '坦克',
  warrior: '战士',
  assassin: '刺客',
  mage: '法师',
  marksman: '射手',
  support: '辅助',
};

function getMissingRoles(existingRoles: Set<HeroRole>): HeroRole[] {
  const allRoles: HeroRole[] = ['tank', 'warrior', 'assassin', 'mage', 'marksman', 'support'];
  return allRoles.filter(r => !existingRoles.has(r));
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
