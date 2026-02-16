export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter((x) => x !== undefined && x !== null && x !== false && x !== '').join(' ');
}
