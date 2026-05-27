import { TYPE_CHART } from './types.js';

export const CREATURES = [
  {
    id: 'pyron',
    name: 'Pyron',
    type: 'Fire',
    hp: 104,
    attack: 28,
    defense: 13,
    speed: 24,
    color: TYPE_CHART.Fire.color,
    accent: '#ffd166',
    silhouette: 'flame',
    moves: ['flame-burst', 'fire-spin', 'heat-claw'],
  },
  {
    id: 'aquafy',
    name: 'Aquafy',
    type: 'Water',
    hp: 114,
    attack: 22,
    defense: 18,
    speed: 19,
    color: TYPE_CHART.Water.color,
    accent: '#80edff',
    silhouette: 'drop',
    moves: ['aqua-jet', 'bubble-wave', 'hydro-guard'],
  },
  {
    id: 'florabite',
    name: 'Florabite',
    type: 'Grass',
    hp: 120,
    attack: 20,
    defense: 23,
    speed: 16,
    color: TYPE_CHART.Grass.color,
    accent: '#d9ed92',
    silhouette: 'leaf',
    moves: ['leaf-slash', 'vine-whip', 'nature-heal'],
  },
];

export function getCreatureById(id) {
  return CREATURES.find((creature) => creature.id === id);
}

export function createBattleCreature(creature) {
  return {
    ...creature,
    maxHp: creature.hp,
    currentHp: creature.hp,
    guard: false,
  };
}
