import type { Hero } from '../types';
import { heroes, getHeroById } from '../data/heroes';

export interface ScoredHero {
  hero: Hero;
  score: number;
  reasons: string[];
}

/**
 * 根据敌方已选英雄和我方已选英雄，推荐最佳反制英雄
 */
export function getCounterPicks(
  enemyTeam: (Hero | null)[],
  ourTeam: (Hero | null)[],
  topN: number = 5
): ScoredHero[] {
  const selectedHeroIds = new Set([
    ...enemyTeam.filter(Boolean).map(h => h!.id),
    ...ourTeam.filter(Boolean).map(h => h!.id),
  ]);

  const availableHeroes = heroes.filter(h => !selectedHeroIds.has(h.id));
  const enemyHeroes = enemyTeam.filter(Boolean) as Hero[];
  const ourHeroes = ourTeam.filter(Boolean) as Hero[];

  // 我方已有职业
  const ourRoles = new Set(ourHeroes.map(h => h.role));

  const scored: ScoredHero[] = availableHeroes.map(hero => {
    let score = 0;
    const reasons: string[] = [];

    // 1. 克制敌方英雄 (+3 per counter)
    for (const enemy of enemyHeroes) {
      if (hero.strongAgainst.includes(enemy.id)) {
        score += 3;
        reasons.push(`克制敌方${enemy.name}`);
      }
      if (hero.weakAgainst.includes(enemy.id)) {
        score -= 2;
        reasons.push(`被敌方${enemy.name}克制`);
      }
    }

    // 2. 与我方英雄搭配 (+1.5 per synergy)
    for (const ally of ourHeroes) {
      if (hero.goodWith.includes(ally.id)) {
        score += 1.5;
        reasons.push(`与${ally.name}搭配良好`);
      }
    }

    // 3. 阵容平衡加分
    if (!ourRoles.has(hero.role)) {
      const roleCount = ourRoles.size;
      if (roleCount < 3) {
        score += 2; // 阵容不完整，补充新角色很重要
      } else {
        score += 1; // 阵容基本成型
      }
    }

    // 4. 如果敌方有多个物理英雄，坦克/战士加分
    const enemyPhysical = enemyHeroes.filter(h => h.damageType === 'physical').length;
    if (enemyPhysical >= 3 && (hero.role === 'tank' || hero.role === 'warrior')) {
      score += 1;
      reasons.push('敌方物理伤害较多');
    }

    // 5. 如果敌方有多个法术英雄，刺客加分
    const enemyMagic = enemyHeroes.filter(h => h.damageType === 'magic').length;
    if (enemyMagic >= 3 && (hero.role === 'assassin' || hero.role === 'warrior')) {
      score += 1;
      reasons.push('敌方法术英雄多，需要突进');
    }

    return { hero, score: Math.round(score * 10) / 10, reasons };
  });

  // 排序并返回 topN
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);
}

/**
 * 获取某个英雄被哪些英雄克制
 */
export function getCounters(heroId: string): Hero[] {
  const hero = getHeroById(heroId);
  if (!hero) return [];
  return hero.weakAgainst.map(id => getHeroById(id)).filter(Boolean) as Hero[];
}

/**
 * 获取某个英雄克制哪些英雄
 */
export function getCounteredBy(heroId: string): Hero[] {
  const hero = getHeroById(heroId);
  if (!hero) return [];
  return hero.strongAgainst.map(id => getHeroById(id)).filter(Boolean) as Hero[];
}
