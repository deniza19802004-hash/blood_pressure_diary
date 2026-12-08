import type { Measurement } from '../types/measurement';
import { formatDateTime, getPressureStatus } from '../lib/format';
import styles from './MeasurementList.module.css';

interface MeasurementListProps {
  measurements: Measurement[];
  isLoading: boolean;
  onDelete: (id: number) => void;
  isDeleting: boolean;
}

export function MeasurementList({
  measurements,
  isLoading,
  onDelete,
  isDeleting,
}: MeasurementListProps) {
  if (isLoading) {
    return <p className={styles.message}>Загрузка записей…</p>;
  }

  if (measurements.length === 0) {
    return <p className={styles.message}>Записей пока нет</p>;
  }

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>История измерений</h2>
      <div className={styles.list}>
        {measurements.map((m) => {
          const status = getPressureStatus(m.systolic, m.diastolic);
          return (
            <div key={m.id} className={styles.card}>
              <div className={styles.main}>
                <div className={styles.pressure}>
                  <span className={styles.values}>
                    {m.systolic}/{m.diastolic}
                  </span>
                  <span className={`${styles.badge} ${styles[status.className]}`}>
                    {status.label}
                  </span>
                </div>
                <div className={styles.meta}>
                  <span className={styles.pulse}>❤ {m.pulse} уд/мин</span>
                  <span className={styles.date}>{formatDateTime(m.measured_at)}</span>
                </div>
                {m.note && <p className={styles.note}>{m.note}</p>}
              </div>
              <button
                className={styles.deleteBtn}
                onClick={() => onDelete(m.id)}
                disabled={isDeleting}
                title="Удалить запись"
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
