import {
  calculateArea,
  calculatePieceWeight,
  kgToPieces,
  piecesToKg,
  kgToMetres,
  metresToKg,
  rollArea,
} from './towel-convert';

describe('Towel Converter - Acceptance Tests', () => {
  test('1. Piece 40×40 cm 300 GSM: 48 g/pc, 1kg = 20.83 pcs (20 whole), 100 pcs = 4.8 kg', () => {
    const area = calculateArea(40, 40);
    expect(area).toBe(0.16); // 40cm × 40cm = 0.4m × 0.4m = 0.16 m²

    const pieceWeight = calculatePieceWeight(300, area);
    expect(pieceWeight).toBeCloseTo(48, 1); // 300 GSM × 0.16 m² = 48g

    const piecesPerKg = kgToPieces(1, pieceWeight);
    expect(piecesPerKg).toBeCloseTo(20.83, 1); // 1000g / 48g = 20.83

    const kg = piecesToKg(100, pieceWeight);
    expect(kg).toBeCloseTo(4.8, 1); // 100 × 48g / 1000 = 4.8kg
  });

  test('2. Piece 30×30 cm 250 GSM: 22.5 g/pc, 1kg = 44.44 pcs', () => {
    const area = calculateArea(30, 30);
    expect(area).toBe(0.09); // 0.3m × 0.3m = 0.09 m²

    const pieceWeight = calculatePieceWeight(250, area);
    expect(pieceWeight).toBeCloseTo(22.5, 1); // 250 × 0.09 = 22.5g

    const piecesPerKg = kgToPieces(1, pieceWeight);
    expect(piecesPerKg).toBeCloseTo(44.44, 1); // 1000 / 22.5 = 44.44
  });

  test('3. Piece 70×140 cm 500 GSM: 490 g/pc, 10kg = 20.41 pcs', () => {
    const area = calculateArea(70, 140);
    expect(area).toBe(0.98); // 0.7m × 1.4m = 0.98 m²

    const pieceWeight = calculatePieceWeight(500, area);
    expect(pieceWeight).toBeCloseTo(490, 1); // 500 × 0.98 = 490g

    const piecesPerKg = kgToPieces(10, pieceWeight);
    expect(piecesPerKg).toBeCloseTo(20.41, 1); // 10000 / 490 = 20.41
  });

  test('4. Roll width 150cm 300 GSM 1kg: 2.222m and 3.333 m²', () => {
    const metres = kgToMetres(1, 300, 150);
    expect(metres).toBeCloseTo(2.222, 2); // (1 × 1000) / (300 × 1.5) = 2.222

    const area = rollArea(metres, 150);
    expect(area).toBeCloseTo(3.333, 2); // 2.222m × 1.5m = 3.333 m²
  });

  test('5. Roll width 150cm 300 GSM 100m: 45 kg', () => {
    const kg = metresToKg(100, 300, 150);
    expect(kg).toBeCloseTo(45, 1); // (100 × 300 × 1.5) / 1000 = 45
  });
});
