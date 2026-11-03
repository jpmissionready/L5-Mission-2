const MIN_YEAR = 1900;
const MAX_YEAR = 2100;
const ALPHABET = "abcdefghijklmnopqrstuvwxyz";

export function calculateCarValue(model, year) {
  if (typeof model !== "string" || model.trim() === "") {
    throw new Error("Invalid model");
  }

  if (!Number.isInteger(year) || year < MIN_YEAR || year > MAX_YEAR) {
    throw new Error("Invalid year");
  }

  let total = 0;
  for (const character of model.toLowerCase()) {
    const position = ALPHABET.indexOf(character);
    if (position !== -1) {
      total = total + position + 1;
    }
  }

  return total * 100 + year;
}
