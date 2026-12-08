import type { ReactNode } from 'react';
import styles from './AppLayout.module.css';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>❤️</span>
            <div>
              <h1 className={styles.title}>Дневник АД</h1>
              <p className={styles.subtitle}>Артериальное давление и пульс</p>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        {children}
      </main>

      <footer className={styles.footer}>
        <p>Учебный проект · React + FastAPI</p>
      </footer>
    </div>
  );
}
