export function calculateRemainingFuel(currentFuel, distance, efficiency) {
  return currentFuel - (distance / efficiency);
}

export function isFuelSufficient(fuel, distance, efficiency) {
  return fuel >= distance / efficiency;
}

export function addDistance(oldDist, newDist) {
  return oldDist + newDist;
}