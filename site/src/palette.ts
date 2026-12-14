/** Encres du site. Garder aligné avec les variables de style.css. */
export const PAPER: [number, number, number] = [231, 225, 212];
export const INK: [number, number, number] = [28, 25, 21];
export const SPOT: [number, number, number] = [196, 72, 50];

/** Matrice de Bayer 8×8, ordre classique (0–63). Une seule source pour le shader et le canvas. */
export const BAYER8: readonly number[] = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28,
  52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39,
  13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
];

export function bayerThreshold(x: number, y: number): number {
  return BAYER8[((y & 7) * 8 + (x & 7)) % 64]! / 64;
}
