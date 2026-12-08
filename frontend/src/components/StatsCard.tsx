import type { SummaryStats } from '../types/measurement';
import styles from './StatsCard.module.css';

interface StatsCardProps {
  stats: SummaryStats | undefined;
  isLoading: boolean;
}

export function StatsCard({ stats, isLoading }: StatsCardProps) {
  if (isLoading) {
    return (
      <div className={styles.card}>
        <p className={styles.loading}>Загрузка статистики…</p>
      </div>
    );
  }

  if (!stats || stats.count === 0) {
    return (
      <div className={styles.card}>
        <p className={styles.empty}>Пока нет измерений. Добавьте первое!</p>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Сводка</h2>
      <div className={styles.grid}>
        <div className={styles.item}>
          <span className={styles.label}>Записей</span>
          <span className={styles.value}>{stats.count}</span>
        </div>
        <div className={styles.item}>
          <span className={styles.label}>Ср. систол.</span>
          <span className={styles.value}>{stats.avg_systolic}</span>
        </div>
        <div className={styles.item}>
          <span className={styles.label}>Ср. диастол.</span>
          <span className={styles.value}>{stats.avg_diastolic}</span>
        </div>
        <div className={styles.item}>
          <span className={styles.label}>Ср. пульс</span>
          <span className={styles.value}>{stats.avg_pulse}</span>
        </div>
      </div>
    </div>
  );
}
