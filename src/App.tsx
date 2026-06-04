import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { TeamBuilder } from './components/TeamBuilder';
import { RecommendationPanel } from './components/RecommendationPanel';
import { AnalysisPanel } from './components/AnalysisPanel';
import { useTeamState } from './hooks/useTeamState';
import { useAnalysis } from './hooks/useAnalysis';
import { getHeroById } from './data/heroes';

export default function App() {
  const {
    teamState,
    selectHero,
    removeHero,
    openSelector,
    closeSelector,
    resetAll,
    swapTeams,
    randomFill,
  } = useTeamState();

  const { blueTeam, redTeam, currentUserSlot } = teamState;

  // 用户当前选中的我方英雄（用于显示出装）
  const [userHeroId, setUserHeroId] = useState<string | null>(null);

  // 找到用户选择的英雄对象
  const userHero = useMemo(() => {
    if (!userHeroId) return null;
    return getHeroById(userHeroId) || null;
  }, [userHeroId]);

  // 当用户在我方选择英雄时，更新 userHero
  const handleSlotClick = (team: 'blue' | 'red', index: number) => {
    openSelector(team, index);
    // 如果点击的是我方已选英雄，设置为当前用户英雄
    const hero = team === 'blue' ? blueTeam[index] : redTeam[index];
    if (team === 'blue' && hero) {
      setUserHeroId(hero.id);
    }
  };

  const handleSelectHero = (hero: import('./types').Hero) => {
    selectHero(hero);
    // 如果选择到我方，自动设为当前用户英雄
    if (currentUserSlot?.team === 'blue') {
      setUserHeroId(hero.id);
    }
  };

  const { counterPicks, winRateResult, buildRecommendation, bothTeamsFull } = useAnalysis(
    blueTeam,
    redTeam,
    userHero,
  );

  // 处理推荐面板点击 - 直接放入我方第一个空位
  const handleRecommendClick = (heroId: string) => {
    const hero = getHeroById(heroId);
    if (!hero) return;
    const emptyIndex = blueTeam.findIndex(h => h === null);
    if (emptyIndex === -1) return;
    selectHero(hero, 'blue', emptyIndex);
    setUserHeroId(hero.id);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onReset={resetAll} onSwap={swapTeams} />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6 space-y-6">
        {/* 阵容构建区 */}
        <section>
          <TeamBuilder
            blueTeam={blueTeam}
            redTeam={redTeam}
            currentUserSlot={currentUserSlot}
            onSlotClick={handleSlotClick}
            onSlotRemove={removeHero}
            onSelectHero={handleSelectHero}
            onCloseSelector={closeSelector}
            onRandomFill={randomFill}
          />
        </section>

        {/* 推荐面板 */}
        {counterPicks.length > 0 && (
          <section>
            <RecommendationPanel
              counterPicks={counterPicks}
              onSelectHero={handleRecommendClick}
            />
          </section>
        )}

        {/* 分析面板 */}
        <section>
          <AnalysisPanel
            winRateResult={winRateResult}
            buildRecommendation={buildRecommendation}
            selectedHero={userHero}
            bothTeamsFull={bothTeamsFull}
          />
        </section>
      </main>

      {/* 底部 */}
      <footer className="border-t border-game-border py-3 text-center">
        <p className="text-xs text-game-text-dim">
          王者荣耀英雄选择助手 · 数据仅供娱乐参考 · 实际游戏请以版本为准
        </p>
      </footer>
    </div>
  );
}
