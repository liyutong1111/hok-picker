import type { Hero, ItemBuild, Item } from '../types';
import { getItemById, getItemsByIds } from '../data/items';

export interface BuildRecommendation {
  build: ItemBuild;
  coreItems: Item[];
  boots: Item[];
  situational: Item[];
  notes: string[];
}

/**
 * 根据敌方阵容调整出装推荐
 */
export function getRecommendedBuild(
  hero: Hero,
  enemyTeam: (Hero | null)[]
): BuildRecommendation {
  const enemyHeroes = enemyTeam.filter(Boolean) as Hero[];
  const builds = hero.builds;

  // 默认使用第一套出装
  let selectedBuild = builds[0];
  const notes: string[] = [];

  // 判断敌方伤害类型
  const enemyPhysical = enemyHeroes.filter(h => h.damageType === 'physical').length;
  const enemyMagic = enemyHeroes.filter(h => h.damageType === 'magic').length;

  // 调整出装策略
  if (enemyPhysical >= 3 && selectedBuild.playstyle !== 'defensive') {
    // 敌方物理多，推荐防御出装
    const defBuild = builds.find(b => b.playstyle === 'defensive');
    if (defBuild) {
      selectedBuild = defBuild;
      notes.push('敌方物理伤害较多，推荐防御出装');
    }
  }

  if (enemyMagic >= 3 && !selectedBuild.situational.includes('mofangnvdou')) {
    notes.push('敌方法术伤害较多，建议补魔女斗篷');
  }

  // 构建出装列表
  const coreItems = getItemsByIds(selectedBuild.coreItems);
  const boots = getItemsByIds(selectedBuild.boots);
  const situational = getItemsByIds(selectedBuild.situational);

  // 根据敌方阵容调整情景装备优先级
  if (enemyPhysical >= 3) {
    // 物理阵容：优先物抗装
    const defFirst = ['fanjia', 'buxiangzhengzhao', 'jidaohanbao', 'xianjiazhiren'];
    situational.sort((a, b) => {
      const aIdx = defFirst.indexOf(a.id);
      const bIdx = defFirst.indexOf(b.id);
      if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
      if (aIdx !== -1) return -1;
      if (bIdx !== -1) return 1;
      return 0;
    });
  }

  if (enemyMagic >= 3) {
    // 法术阵容：优先魔抗装
    const mrFirst = ['mofangnvdou', 'xianjiazhiren'];
    situational.sort((a, b) => {
      const aIdx = mrFirst.indexOf(a.id);
      const bIdx = mrFirst.indexOf(b.id);
      if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
      if (aIdx !== -1) return -1;
      if (bIdx !== -1) return 1;
      return 0;
    });
  }

  return {
    build: selectedBuild,
    coreItems,
    boots,
    situational,
    notes,
  };
}
