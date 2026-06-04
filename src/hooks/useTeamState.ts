import { useState, useCallback } from 'react';
import type { Hero, TeamState } from '../types';

const EMPTY_SLOTS: (Hero | null)[] = [null, null, null, null, null];

export function useTeamState() {
  const [teamState, setTeamState] = useState<TeamState>({
    blueTeam: [...EMPTY_SLOTS],
    redTeam: [...EMPTY_SLOTS],
    currentUserSlot: null,
  });

  const selectHero = useCallback((hero: Hero, directTeam?: 'blue' | 'red', directIndex?: number) => {
    setTeamState(prev => {
      // 支持直接指定位置（绕过 currentUserSlot）
      const team = directTeam || prev.currentUserSlot?.team;
      const index = directIndex ?? prev.currentUserSlot?.index;
      if (!team || index === undefined || index === null) return prev;

      const newTeam = team === 'blue'
        ? [...prev.blueTeam]
        : [...prev.redTeam];
      newTeam[index] = hero;
      return {
        ...prev,
        blueTeam: team === 'blue' ? newTeam : prev.blueTeam,
        redTeam: team === 'red' ? newTeam : prev.redTeam,
        currentUserSlot: null,
      };
    });
  }, []);

  const removeHero = useCallback((team: 'blue' | 'red', index: number) => {
    setTeamState(prev => {
      const newTeam = team === 'blue'
        ? [...prev.blueTeam]
        : [...prev.redTeam];
      newTeam[index] = null;
      return {
        ...prev,
        blueTeam: team === 'blue' ? newTeam : prev.blueTeam,
        redTeam: team === 'red' ? newTeam : prev.redTeam,
      };
    });
  }, []);

  const openSelector = useCallback((team: 'blue' | 'red', index: number) => {
    setTeamState(prev => ({
      ...prev,
      currentUserSlot: { team, index },
    }));
  }, []);

  const closeSelector = useCallback(() => {
    setTeamState(prev => ({
      ...prev,
      currentUserSlot: null,
    }));
  }, []);

  const resetAll = useCallback(() => {
    setTeamState({
      blueTeam: [...EMPTY_SLOTS],
      redTeam: [...EMPTY_SLOTS],
      currentUserSlot: null,
    });
  }, []);

  const swapTeams = useCallback(() => {
    setTeamState(prev => ({
      ...prev,
      blueTeam: [...prev.redTeam],
      redTeam: [...prev.blueTeam],
    }));
  }, []);

  const randomFill = useCallback((team: 'blue' | 'red') => {
    setTeamState(prev => {
      // 动态 import heroes 避免循环依赖
      const { heroes } = require('../data/heroes');
      const usedIds = new Set([
        ...prev.blueTeam.filter(Boolean).map((h: Hero) => h.id),
        ...prev.redTeam.filter(Boolean).map((h: Hero) => h.id),
      ]);
      const available = (heroes as Hero[]).filter(h => !usedIds.has(h.id));

      const roles: Hero['role'][] = ['tank', 'warrior', 'assassin', 'mage', 'marksman', 'support'];
      const newTeam: (Hero | null)[] = [];
      const usedRoles = new Set<string>();

      for (let i = 0; i < 5; i++) {
        const targetRole = roles[i];
        const candidates = available.filter(
          h => h.role === targetRole && !newTeam.find(t => t?.id === h.id)
        );
        if (candidates.length > 0) {
          const pick = candidates[Math.floor(Math.random() * candidates.length)];
          newTeam.push(pick);
          usedRoles.add(targetRole);
        } else {
          const any = available.filter(h => !newTeam.find(t => t?.id === h.id));
          if (any.length > 0) {
            newTeam.push(any[Math.floor(Math.random() * any.length)]);
          } else {
            newTeam.push(null);
          }
        }
      }

      return {
        ...prev,
        blueTeam: team === 'blue' ? newTeam : prev.blueTeam,
        redTeam: team === 'red' ? newTeam : prev.redTeam,
      };
    });
  }, []);

  return {
    teamState,
    selectHero,
    removeHero,
    openSelector,
    closeSelector,
    resetAll,
    swapTeams,
    randomFill,
  };
}
