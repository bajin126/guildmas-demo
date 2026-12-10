/**
 * Count the total number of candies in a list of bags.
 * Each bag is a non-negative integer.
 */
export function totalCandies(bags) {
  let total = 0;
  for (let i = 0; i < bags.length; i += 1) {
    total += bags[i];
  }
  return total;
}
