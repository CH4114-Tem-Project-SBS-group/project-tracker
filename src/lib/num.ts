// Spell out small counts so prose can read naturally ("fifteen projects").
const WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
  "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
  "seventeen", "eighteen", "nineteen", "twenty",
];

export function word(n: number): string {
  return n >= 0 && n < WORDS.length ? WORDS[n] : String(n);
}
