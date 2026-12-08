import type { Measurement, MeasurementCreate, MeasurementUpdate, SummaryStats } from '../types/measurement';

// Базовый URL API.
// В Docker (dev) Vite проксирует /api → backend.
// Можно также указать полный адрес через переменную окружения.
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE}${path}`;

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let detail = 'Произошла ошибка';
    try {
      const data = await response.json();
      detail = data.detail || detail;
    } catch {
      // игнорируем
    }
    throw new Error(detail);
  }

  // Для DELETE (204) тела нет
  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const api = {
  getMeasurements: (): Promise<Measurement[]> =>
    request<Measurement[]>('/measurements'),

  getMeasurement: (id: number): Promise<Measurement> =>
    request<Measurement>(`/measurements/${id}`),

  createMeasurement: (data: MeasurementCreate): Promise<Measurement> =>
    request<Measurement>('/measurements', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateMeasurement: (id: number, data: MeasurementUpdate): Promise<Measurement> =>
    request<Measurement>(`/measurements/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  deleteMeasurement: (id: number): Promise<void> =>
    request<void>(`/measurements/${id}`, {
      method: 'DELETE',
    }),

  getSummary: (): Promise<SummaryStats> =>
    request<SummaryStats>('/stats/summary'),
};
