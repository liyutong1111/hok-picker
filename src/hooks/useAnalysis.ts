import { useMemo } from 'react';
import type { Hero } from '../types';
import { getCounterPicks, type ScoredHero } from '../utils/counterPick';
import { predictWinRate, type WinRateResult } from '../utils/winRate';
import { getRecommendedBuild, type BuildRecommendation } from '../utils/itemBuild';

export function useAnalysis(
  blueTeam: (Hero | null)[],
  redTeam: (Hero | null)[],
  selectedHero: Hero | null
) {
  const counterPicks = useMemo<ScoredHero[]>(() => {
    if (redTeam.every(h => h === null)) return [];
    return getCounterPicks(redTeam, blueTeam, 5);
  }, [redTeam, blueTeam]);

  const winRateResult = useMemo<WinRateResult | null>(() => {
    const blueCount = blueTeam.filter(Boolean).length;
    const redCount = redTeam.filter(Boolean).length;
    if (blueCount === 0 || redCount === 0) return null;
    return predictWinRate(blueTeam, redTeam);
  }, [blueTeam, redTeam]);

  const buildRecommendation = useMemo<BuildRecommendation | null>(() => {
    if (!selectedHero) return null;
    return getRecommendedBuild(selectedHero, redTeam);
  }, [selectedHero, redTeam]);

  const bothTeamsFull = useMemo(() => {
    return blueTeam.every(h => h !== null) && redTeam.every(h => h !== null);
  }, [blueTeam, redTeam]);

  return {
    counterPicks,
    winRateResult,
    buildRecommendation,
    bothTeamsFull,
  };
}
