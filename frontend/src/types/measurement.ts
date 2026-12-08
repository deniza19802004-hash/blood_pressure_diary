export interface Measurement {
  id: number;
  systolic: number;
  diastolic: number;
  pulse: number;
  measured_at: string; // ISO-строка
  note: string | null;
  created_at: string;
  updated_at: string;
}

export interface MeasurementCreate {
  systolic: number;
  diastolic: number;
  pulse: number;
  measured_at?: string;
  note?: string;
}

export interface MeasurementUpdate {
  systolic?: number;
  diastolic?: number;
  pulse?: number;
  measured_at?: string;
  note?: string;
}

export interface SummaryStats {
  count: number;
  avg_systolic: number | null;
  avg_diastolic: number | null;
  avg_pulse: number | null;
}
