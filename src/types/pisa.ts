export type DisciplineId = 'matematicas' | 'lectura' | 'ciencias';

export interface DisciplineInfo {
  id: DisciplineId;
  name: string;
  shortName: string;
  color: string; // Color must remain consistent across geographic areas
  lightColor: string;
  bgBadge: string;
  textColor: string;
  description: string;
}

export type AreaCategory = 'referencia' | 'comunidad' | 'ciudad_autonoma' | 'pais';

export interface GeographicArea {
  id: string;
  name: string;
  shortName: string;
  category: AreaCategory;
  regionCode?: string;
  historicalScores: Record<DisciplineId, Record<number, number | null>>;
  notes?: string;
}

export type LineStylePattern = 'solid' | 'dashed' | 'dotted';
export type MarkerShape = 'circle' | 'square' | 'diamond';

export interface AreaVisualConfig {
  slotIndex: number;
  lineStyle: LineStylePattern;
  strokeDasharray: string;
  strokeWidth: number;
  markerShape: MarkerShape;
  markerSize: number;
}

export interface TrendlineResult {
  slope: number; // points per year or per edition
  intercept: number;
  isPositive: boolean; // slope > 0
  color: string; // Forest green if positive, red if negative
  rSquared: number;
  startPoint: { year: number; score: number };
  endPoint: { year: number; score: number };
  equation: string;
  deltaTotal: number;
}

export interface ActiveSeries {
  areaId: string;
  areaName: string;
  disciplineId: DisciplineId;
  disciplineName: string;
  color: string;
  lineStyle: LineStylePattern;
  strokeDasharray: string;
  markerShape: MarkerShape;
  points: { year: number; score: number }[];
  trendline: TrendlineResult | null;
}
