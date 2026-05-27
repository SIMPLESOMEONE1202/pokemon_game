export const TYPE_CHART = {
  Fire: {
    strongAgainst: ['Grass'],
    weakAgainst: ['Water'],
    color: '#ff6b35',
  },
  Water: {
    strongAgainst: ['Fire'],
    weakAgainst: ['Grass'],
    color: '#2d9cdb',
  },
  Grass: {
    strongAgainst: ['Water'],
    weakAgainst: ['Fire'],
    color: '#43aa52',
  },
};

export function getTypeMultiplier(moveType, defenderType) {
  const type = TYPE_CHART[moveType];

  if (!type) return 1;
  if (type.strongAgainst.includes(defenderType)) return 2;
  if (type.weakAgainst.includes(defenderType)) return 0.5;

  return 1;
}
