import { TrendlineResult } from '../types/pisa';

export const FOREST_GREEN = '#2a6f44'; // Verde bosque apagado y fino
export const ALERT_RED = '#b83b38';    // Rojo apagado y fino

/**
 * Calculates linear regression (y = mx + b) using Ordinary Least Squares (OLS)
 * for a set of data points (year, score).
 */
export function calculateLinearRegression(
  points: { year: number; score: number }[]
): TrendlineResult | null {
  const validPoints = points.filter((p) => p.score !== null && !isNaN(p.score));
  const n = validPoints.length;

  if (n < 2) {
    return null;
  }

  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumX2 = 0;
  let sumY2 = 0;

  for (const pt of validPoints) {
    sumX += pt.year;
    sumY += pt.score;
    sumXY += pt.year * pt.score;
    sumX2 += pt.year * pt.year;
    sumY2 += pt.score * pt.score;
  }

  const denominator = n * sumX2 - sumX * sumX;
  if (denominator === 0) {
    return null;
  }

  const slope = (n * sumXY - sumX * sumY) / denominator;
  const intercept = (sumY - slope * sumX) / n;

  // Calculate R-squared (Coefficient of determination)
  const meanY = sumY / n;
  let ssTotal = 0;
  let ssResidual = 0;

  for (const pt of validPoints) {
    const predicted = slope * pt.year + intercept;
    ssResidual += Math.pow(pt.score - predicted, 2);
    ssTotal += Math.pow(pt.score - meanY, 2);
  }

  const rSquared = ssTotal === 0 ? 1 : Math.max(0, 1 - ssResidual / ssTotal);

  const minYear = validPoints[0].year;
  const maxYear = validPoints[validPoints.length - 1].year;

  const startScore = slope * minYear + intercept;
  const endScore = slope * maxYear + intercept;

  const isPositive = slope >= 0;
  const color = isPositive ? FOREST_GREEN : ALERT_RED;

  const firstScore = validPoints[0].score;
  const lastScore = validPoints[validPoints.length - 1].score;
  const deltaTotal = lastScore - firstScore;

  // Formulate human readable string: e.g. "+0.82 pts/año" or "-1.45 pts/año"
  const sign = slope >= 0 ? '+' : '';
  const equation = `${sign}${(slope * 3).toFixed(1)} pts/edición (${sign}${slope.toFixed(2)} pts/año)`;

  return {
    slope,
    intercept,
    isPositive,
    color,
    rSquared,
    startPoint: { year: minYear, score: startScore },
    endPoint: { year: maxYear, score: endScore },
    equation,
    deltaTotal,
  };
}

/**
 * Format score nicely with optional delta
 */
export function formatScore(score: number | null | undefined): string {
  if (score === null || score === undefined || isNaN(score)) {
    return 'N/D';
  }
  return Math.round(score).toString();
}
