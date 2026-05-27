import { useCallback, useEffect, useMemo, useState } from 'react';
import { CREATURES, createBattleCreature } from '../data/creatures.js';
import { chooseAiMove, orderTurn, buildMoveResult } from '../data/battleLogic.js';
import { getMoveById } from '../data/moves.js';

const INITIAL_LOG = ['Choose your starter and enter the arena.'];
const TURN_DELAY = 760;

function chooseEnemy(playerId) {
  const candidates = CREATURES.filter((creature) => creature.id !== playerId);
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function hpRatio(creature) {
  return creature.currentHp / creature.maxHp;
}

function describeResult(result, actor) {
  if (result.guard) {
    return `${actor.name} raised a shimmering guard.`;
  }

  if (result.healing > 0) {
    return `${actor.name} restored ${result.healing} HP.`;
  }

  if (result.missed) {
    return `${actor.name}'s ${result.move.name} missed.`;
  }

  const typeNote =
    result.multiplier === 2
      ? ' It was super effective.'
      : result.multiplier === 0.5
        ? ' It was resisted.'
        : '';
  const critNote = result.critical ? ' Critical hit!' : '';

  return `${actor.name} used ${result.move.name} for ${result.damage} damage.${typeNote}${critNote}`;
}

export default function useBattle() {
  const [screen, setScreen] = useState('home');
  const [player, setPlayer] = useState(null);
  const [enemy, setEnemy] = useState(null);
  const [log, setLog] = useState(INITIAL_LOG);
  const [isResolving, setIsResolving] = useState(false);
  const [winner, setWinner] = useState(null);
  const [lastAction, setLastAction] = useState(null);

  const availableMoves = useMemo(() => {
    if (!player) return [];
    return player.moves.map(getMoveById);
  }, [player]);

  const startSelection = useCallback(() => {
    setScreen('select');
    setLog(['Pick the creature that matches your battle style.']);
    setWinner(null);
    setPlayer(null);
    setEnemy(null);
  }, []);

  const startBattle = useCallback((creatureId) => {
    const selected = CREATURES.find((creature) => creature.id === creatureId);
    const opponent = chooseEnemy(creatureId);

    setPlayer(createBattleCreature(selected));
    setEnemy(createBattleCreature(opponent));
    setWinner(null);
    setIsResolving(false);
    setLastAction(null);
    setScreen('battle');
    setLog([`${selected.name} steps in against ${opponent.name}.`, 'Select a move.']);
  }, []);

  const restartBattle = useCallback(() => {
    setScreen('home');
    setPlayer(null);
    setEnemy(null);
    setWinner(null);
    setIsResolving(false);
    setLastAction(null);
    setLog(INITIAL_LOG);
  }, []);

  const appendLog = useCallback((entry) => {
    setLog((current) => [entry, ...current].slice(0, 8));
  }, []);

  const applyResult = useCallback((result) => {
    setPlayer((current) => {
      if (!current) return current;
      if (result.targetKey === 'player') {
        return { ...current, currentHp: Math.max(0, current.currentHp - result.damage), guard: false };
      }
      if (result.actorKey === 'player') {
        return { ...current, currentHp: result.nextActorHp, guard: result.guard };
      }
      return { ...current, guard: false };
    });

    setEnemy((current) => {
      if (!current) return current;
      if (result.targetKey === 'enemy') {
        return { ...current, currentHp: Math.max(0, current.currentHp - result.damage), guard: false };
      }
      if (result.actorKey === 'enemy') {
        return { ...current, currentHp: result.nextActorHp, guard: result.guard };
      }
      return { ...current, guard: false };
    });

    setLastAction({
      actor: result.actorKey,
      target: result.targetKey,
      move: result.move,
      damage: result.damage,
      healing: result.healing,
      missed: result.missed,
      guard: result.guard,
    });
  }, []);

  const performMove = useCallback(
    async (moveId) => {
      if (!player || !enemy || isResolving || winner) return;

      const playerMove = getMoveById(moveId);
      const enemyMove = chooseAiMove(enemy);
      const order = orderTurn(player, enemy);
      const actors = {
        player: { creature: player, move: playerMove, targetKey: 'enemy' },
        enemy: { creature: enemy, move: enemyMove, targetKey: 'player' },
      };
      let simulatedPlayer = { ...player, guard: false };
      let simulatedEnemy = { ...enemy, guard: false };

      setIsResolving(true);
      appendLog(`Turn order: ${order.map((key) => actors[key].creature.name).join(' then ')}.`);

      for (const actorKey of order) {
        const actorState = actorKey === 'player' ? simulatedPlayer : simulatedEnemy;
        const targetKey = actors[actorKey].targetKey;
        const targetState = targetKey === 'player' ? simulatedPlayer : simulatedEnemy;

        if (actorState.currentHp <= 0 || targetState.currentHp <= 0) continue;

        const result = buildMoveResult({
          actorKey,
          targetKey,
          actor: actorState,
          target: targetState,
          move: actors[actorKey].move,
        });

        if (actorKey === 'player') {
          simulatedPlayer = {
            ...simulatedPlayer,
            currentHp: result.nextActorHp,
            guard: result.guard,
          };
        } else {
          simulatedEnemy = {
            ...simulatedEnemy,
            currentHp: result.nextActorHp,
            guard: result.guard,
          };
        }

        if (result.targetKey === 'player') {
          simulatedPlayer = {
            ...simulatedPlayer,
            currentHp: Math.max(0, simulatedPlayer.currentHp - result.damage),
          };
        }

        if (result.targetKey === 'enemy') {
          simulatedEnemy = {
            ...simulatedEnemy,
            currentHp: Math.max(0, simulatedEnemy.currentHp - result.damage),
          };
        }

        applyResult(result);
        appendLog(describeResult(result, actorState));
        await new Promise((resolve) => setTimeout(resolve, TURN_DELAY));
      }

      const nextWinner =
        simulatedEnemy.currentHp <= 0 ? 'player' : simulatedPlayer.currentHp <= 0 ? 'enemy' : null;

      if (nextWinner) {
        setWinner(nextWinner);
        setScreen('ended');
        appendLog(nextWinner === 'player' ? 'Victory secured.' : 'Defeat. The arena claims this round.');
      }

      setIsResolving(false);
    },
    [appendLog, applyResult, enemy, isResolving, player, winner],
  );

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('battle:update', {
        detail: {
          screen,
          player,
          enemy,
          winner,
          lastAction,
        },
      }),
    );
  }, [screen, player, enemy, winner, lastAction]);

  return {
    creatures: CREATURES,
    screen,
    player,
    enemy,
    log,
    isResolving,
    winner,
    availableMoves,
    playerHpRatio: player ? hpRatio(player) : 0,
    enemyHpRatio: enemy ? hpRatio(enemy) : 0,
    startSelection,
    startBattle,
    performMove,
    restartBattle,
  };
}
