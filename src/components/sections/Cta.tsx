import { ArrowRight, Sparkles } from 'lucide-react';
import styles from './Cta.module.css';

export default function Cta() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.glow} />
          <div className={styles.content}>
            <div className={styles.badge}>
              <Sparkles size={12} />
              <span>Start building today</span>
            </div>
            <h2 className={styles.title}>
              Ready to ship at the
              <br />
              <span className={styles.titleGradient}>speed of thought?</span>
            </h2>
            <p className={styles.subtitle}>
              Join 10,000+ teams who trust NovaSpark to take their products from idea to production.
              No configuration. No compromise.
            </p>
            <div className={styles.actions}>
              <button className={styles.primaryBtn}>
                Get started free
                <ArrowRight size={18} />
              </button>
              <button className={styles.secondaryBtn}>
                Book a demo
              </button>
            </div>
            <p className={styles.disclaimer}>
              Free forever plan available · No credit card required
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
