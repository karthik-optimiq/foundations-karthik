/**
 * Sum of evens  ·  Easy
 *
 * The clinic counts how many minutes of even-numbered appointment slots were booked today.
 * Given a list of whole numbers, return the sum of only the even ones.
 *
 * Examples
 *
 *   sumOfEvens([1, 2, 3, 4])  ->  6
 *   sumOfEvens([1, 3, 5])     ->  0
 *   sumOfEvens([])            ->  0
 *   sumOfEvens([-2, 3, 4])    ->  2
 *
 * Rules
 *
 *   - An empty list adds up to 0.
 *   - Negative even numbers count too.
 *
 * Check your answer:  pnpm learn   or   pnpm test sum-of-evens
 * Stuck? Open HINTS.md in this folder, one hint at a time.
 */
export function sumOfEvens(numbers: number[]): number {
  // throw new Error("Not implemented");

  let sum = 0;
  for (const n of numbers){
    if (n % 2 === 0) {
      sum += n;
    }
  }
  return sum;
}
