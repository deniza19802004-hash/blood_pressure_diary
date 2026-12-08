import { useState, type FormEvent } from 'react';
import type { MeasurementCreate } from '../types/measurement';
import styles from './MeasurementForm.module.css';

interface MeasurementFormProps {
  onSubmit: (data: MeasurementCreate) => void;
  isSubmitting: boolean;
}

export function MeasurementForm({ onSubmit, isSubmitting }: MeasurementFormProps) {
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [pulse, setPulse] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    const sys = Number(systolic);
    const dia = Number(diastolic);
    const pul = Number(pulse);

    if (!systolic || !diastolic || !pulse) {
      setError('Заполните все обязательные поля');
      return;
    }

    if (sys <= dia) {
      setError('Систолическое давление должно быть больше диастолического');
      return;
    }

    if (sys < 50 || sys > 300 || dia < 30 || dia > 200 || pul < 30 || pul > 250) {
      setError('Проверьте диапазоны значений');
      return;
    }

    onSubmit({
      systolic: sys,
      diastolic: dia,
      pulse: pul,
      note: note.trim() || undefined,
    });

    // Очищаем форму после успешной отправки
    setSystolic('');
    setDiastolic('');
    setPulse('');
    setNote('');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Новое измерение</h2>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="systolic">Систолическое (верхнее)</label>
          <input
            id="systolic"
            type="number"
            placeholder="120"
            value={systolic}
            onChange={(e) => setSystolic(e.target.value)}
            min={50}
            max={300}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="diastolic">Диастолическое (нижнее)</label>
          <input
            id="diastolic"
            type="number"
            placeholder="80"
            value={diastolic}
            onChange={(e) => setDiastolic(e.target.value)}
            min={30}
            max={200}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="pulse">Пульс</label>
          <input
            id="pulse"
            type="number"
            placeholder="72"
            value={pulse}
            onChange={(e) => setPulse(e.target.value)}
            min={30}
            max={250}
            required
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="note">Заметка (необязательно)</label>
        <input
          id="note"
          type="text"
          placeholder="Например: после прогулки, утром…"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={500}
        />
      </div>

      {error && <p className={styles.error}>{error}</p>}

      <button type="submit" className={styles.button} disabled={isSubmitting}>
        {isSubmitting ? 'Сохраняю…' : 'Добавить запись'}
      </button>
    </form>
  );
}
