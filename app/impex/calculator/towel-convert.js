export const MATERIAL_GRADES = [
  {
    name: "Microfibre 80/20",
    gsmPresets: [200, 250, 300, 350, 400, 500, 600],
    defaultGsm: 300,
  },
  {
    name: "Cotton terry",
    gsmPresets: [300, 400, 500, 600, 700],
    defaultGsm: 400,
  },
  {
    name: "Custom",
    gsmPresets: [],
    defaultGsm: 300,
  },
];

/**
 * Calculate area in m² from dimensions in cm
 */
export function calculateArea(lengthCm, widthCm) {
  if (!lengthCm || !widthCm || lengthCm <= 0 || widthCm <= 0) return 0;
  return (lengthCm / 100) * (widthCm / 100);
}

/**
 * Calculate piece weight in grams
 */
export function calculatePieceWeight(gsm, areaM2) {
  if (!gsm || !areaM2 || gsm <= 0 || areaM2 <= 0) return 0;
  return gsm * areaM2;
}

/**
 * Convert kg to pieces
 */
export function kgToPieces(kg, pieceWeightG) {
  if (!kg || !pieceWeightG || kg <= 0 || pieceWeightG <= 0) return 0;
  return (kg * 1000) / pieceWeightG;
}

/**
 * Convert pieces to kg
 */
export function piecesToKg(pieces, pieceWeightG) {
  if (!pieces || !pieceWeightG || pieces <= 0 || pieceWeightG <= 0) return 0;
  return (pieces * pieceWeightG) / 1000;
}

/**
 * Convert kg to running length (metres) for fabric roll
 */
export function kgToMetres(kg, gsm, widthCm) {
  if (!kg || !gsm || !widthCm || kg <= 0 || gsm <= 0 || widthCm <= 0) return 0;
  const widthM = widthCm / 100;
  return (kg * 1000) / (gsm * widthM);
}

/**
 * Convert running length (metres) to kg for fabric roll
 */
export function metresToKg(metres, gsm, widthCm) {
  if (!metres || !gsm || !widthCm || metres <= 0 || gsm <= 0 || widthCm <= 0) return 0;
  const widthM = widthCm / 100;
  return (metres * gsm * widthM) / 1000;
}

/**
 * Calculate total area for fabric roll
 */
export function rollArea(metres, widthCm) {
  if (!metres || !widthCm || metres <= 0 || widthCm <= 0) return 0;
  const widthM = widthCm / 100;
  return metres * widthM;
}
