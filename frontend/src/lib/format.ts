/** Форматирует ISO-дату в удобный вид для русского пользователя */
export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** Определяет, нормальное ли давление (очень упрощённо) */
export function getPressureStatus(systolic: number, diastolic: number): {
  label: string;
  className: string;
} {
  if (systolic >= 140 || diastolic >= 90) {
    return { label: 'Высокое', className: 'status-high' };
  }
  if (systolic >= 130 || diastolic >= 85) {
    return { label: 'Повышенное', className: 'status-elevated' };
  }
  if (systolic < 90 || diastolic < 60) {
    return { label: 'Низкое', className: 'status-low' };
  }
  return { label: 'Норма', className: 'status-normal' };
}
