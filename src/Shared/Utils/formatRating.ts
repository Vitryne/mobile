// Nota com uma casa decimal no formato brasileiro (4.9 -> "4,9")
export function formatRating(value: number) {
  return value.toFixed(1).replace(".", ",");
}
