import { getMoveById } from './moves.js';
import { getTypeMultiplier } from './types.js';

const CRITICAL_CHANCE = 0.1;
const CRITICAL_MULTIPLIER = 1.5;

export function calculateDamage({ attacker, defender, move, random = Math.random }) {
  if (move.effect === 'heal' || move.effect === 'guard') {
    return {
      damage: 0,
      critical: false,
      missed: false,
      multiplier: 1,
    };
  }

  const missed = random() * 100 > move.accuracy;

  if (missed) {
    return {
      damage: 0,
      critical: false,
      missed: true,
      multiplier: 1,
    };
  }

  const multiplier = getTypeMultiplier(move.type, defender.type);
  const critical = random() < CRITICAL_CHANCE;
  const guardMultiplier = defender.guard ? 0.5 : 1;
  const baseDamage = Math.max(4, move.power + attacker.attack - defender.defense);
  const rawDamage = baseDamage * multiplier * (critical ? CRITICAL_MULTIPLIER : 1) * guardMultiplier;

  return {
    damage: Math.round(rawDamage),
    critical,
    missed: false,
    multiplier,
  };
}

export function chooseAiMove(creature) {
  const moves = creature.moves.map(getMoveById);
  const damagingMoves = moves.filter((move) => move.power > 0);

  if (creature.currentHp < creature.maxHp * 0.35) {
    const healMove = moves.find((move) => move.effect === 'heal');
    if (healMove && Math.random() < 0.55) return healMove;
  }

  if (Math.random() < 0.38 && damagingMoves.length > 0) {
    return [...damagingMoves].sort((a, b) => b.power - a.power)[0];
  }

  return moves[Math.floor(Math.random() * moves.length)];
}

export function orderTurn(player, enemy) {
  if (player.speed === enemy.speed) {
    return Math.random() > 0.5 ? ['player', 'enemy'] : ['enemy', 'player'];
  }

  return player.speed > enemy.speed ? ['player', 'enemy'] : ['enemy', 'player'];
}

export function buildMoveResult({ actorKey, targetKey, actor, target, move }) {
  if (move.effect === 'heal') {
    const nextHp = Math.min(actor.maxHp, actor.currentHp + move.heal);
    return {
      actorKey,
      targetKey: actorKey,
      move,
      damage: 0,
      healing: nextHp - actor.currentHp,
      missed: false,
      critical: false,
      multiplier: 1,
      nextActorHp: nextHp,
      guard: false,
    };
  }

  if (move.effect === 'guard') {
    return {
      actorKey,
      targetKey: actorKey,
      move,
      damage: 0,
      healing: 0,
      missed: false,
      critical: false,
      multiplier: 1,
      nextActorHp: actor.currentHp,
      guard: true,
    };
  }

  const damageResult = calculateDamage({ attacker: actor, defender: target, move });

  return {
    actorKey,
    targetKey,
    move,
    damage: damageResult.damage,
    healing: 0,
    missed: damageResult.missed,
    critical: damageResult.critical,
    multiplier: damageResult.multiplier,
    nextActorHp: actor.currentHp,
    guard: false,
  };
}
