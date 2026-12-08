import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../api/client';
import type { MeasurementCreate } from '../../types/measurement';
import { MeasurementForm } from '../../components/MeasurementForm';
import { MeasurementList } from '../../components/MeasurementList';
import { StatsCard } from '../../components/StatsCard';
import styles from './MeasurementsPage.module.css';

export function MeasurementsPage() {
  const queryClient = useQueryClient();

  // Загрузка списка измерений
  const {
    data: measurements = [],
    isLoading: isLoadingList,
    error: listError,
  } = useQuery({
    queryKey: ['measurements'],
    queryFn: api.getMeasurements,
  });

  // Загрузка статистики
  const { data: stats, isLoading: isLoadingStats } = useQuery({
    queryKey: ['summary'],
    queryFn: api.getSummary,
  });

  // Создание новой записи
  const createMutation = useMutation({
    mutationFn: (data: MeasurementCreate) => api.createMeasurement(data),
    onSuccess: () => {
      // После успешного создания обновляем список и статистику
      queryClient.invalidateQueries({ queryKey: ['measurements'] });
      queryClient.invalidateQueries({ queryKey: ['summary'] });
    },
  });

  // Удаление записи
  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.deleteMeasurement(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['measurements'] });
      queryClient.invalidateQueries({ queryKey: ['summary'] });
    },
  });

  function handleCreate(data: MeasurementCreate) {
    createMutation.mutate(data);
  }

  function handleDelete(id: number) {
    if (window.confirm('Удалить эту запись?')) {
      deleteMutation.mutate(id);
    }
  }

  return (
    <div className={styles.page}>
      <StatsCard stats={stats} isLoading={isLoadingStats} />

      <MeasurementForm
        onSubmit={handleCreate}
        isSubmitting={createMutation.isPending}
      />

      {createMutation.isError && (
        <p className={styles.error}>
          Ошибка при добавлении: {(createMutation.error as Error).message}
        </p>
      )}

      {listError && (
        <p className={styles.error}>
          Не удалось загрузить записи: {(listError as Error).message}
        </p>
      )}

      <MeasurementList
        measurements={measurements}
        isLoading={isLoadingList}
        onDelete={handleDelete}
        isDeleting={deleteMutation.isPending}
      />
    </div>
  );
}
