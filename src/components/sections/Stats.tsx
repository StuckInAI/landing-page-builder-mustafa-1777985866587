import { type Stat } from '@/types';
import styles from './Stats.module.css';

const STATS: Stat[] = [
  { value: '10K', label: 'Teams worldwide', suffix: '+' },
  { value: '99.99', label: 'Uptime SLA', suffix: '%' },
  { value: '2.4M', label: 'Deployments per day', suffix: '+' },
  { value: '150', label: 'Countries served', suffix: '+' },
];

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {STATS.map((stat) => (
            <div key={stat.label} className={styles.statItem}>
              <div className={styles.statValue}>
                {stat.value}
                {stat.suffix && <span className={styles.suffix}>{stat.suffix}</span>}
              </div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
