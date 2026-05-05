import styles from './LogoStrip.module.css';

const LOGOS = [
  { name: 'Acme Corp', abbr: 'AC' },
  { name: 'Globex', abbr: 'GX' },
  { name: 'Soylent', abbr: 'SY' },
  { name: 'Initech', abbr: 'IT' },
  { name: 'Umbrella', abbr: 'UM' },
  { name: 'Massive Dyn', abbr: 'MD' },
  { name: 'Vandelay', abbr: 'VD' },
];

export default function LogoStrip() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <p className={styles.label}>Trusted by fast-growing teams at</p>
        <div className={styles.logos}>
          {LOGOS.map((logo) => (
            <div key={logo.name} className={styles.logoItem}>
              <div className={styles.logoAvatar}>{logo.abbr}</div>
              <span className={styles.logoName}>{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
