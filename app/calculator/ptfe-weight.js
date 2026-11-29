export const GRADES = [
  { name: "Virgin PTFE", d: 2.16 },
  { name: "15% Glass Filled", d: 2.22 },
  { name: "25% Glass Filled", d: 2.26 },
  { name: "25% Carbon Filled", d: 2.08 },
  { name: "Carbon + Graphite Filled", d: 2.05 },
  { name: "25% Graphite Filled", d: 2.20 },
  { name: "Bronze Filled 40%", d: 3.45 },
  { name: "Custom…", d: null },
];

export function massFromLength(area_mm2, length_mm, density) {
  return area_mm2 * length_mm * density * 1e-6;
}
