export function sagMm(years, massKg = 85, densityKgM3 = 35) {
  const loadFactor = massKg / 80;
  const densFactor = Math.pow(40 / Math.max(20, densityKgM3), 1.15);
  return 8.5 * loadFactor * densFactor * Math.log(1 + years * 1.4);
}
export function yearsToThreshold(threshMm, massKg = 85, densityKgM3 = 35) {
  const scale = 8.5 * (massKg / 80) * Math.pow(40 / Math.max(20, densityKgM3), 1.15);
  return (Math.exp(threshMm / scale) - 1) / 1.4;
}
