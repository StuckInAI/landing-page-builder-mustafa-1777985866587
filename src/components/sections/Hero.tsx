import { useState } from 'react';
import { ArrowRight, Play, Star } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <section className={styles.hero}>
      <div className={styles.bgGlow} />
      <div className={styles.bgGrid} />

      <div className={styles.container}>
        <div className={styles.badge}>
          <Star size={12} fill="currentColor" />
          <span>Trusted by 10,000+ teams worldwide</span>
        </div>

        <h1 className={styles.heading}>
          Build Faster.
          <br />
          <span className={styles.headingGradient}>Ship Smarter.</span>
        </h1>

        <p className={styles.subheading}>
          NovaSpark is the all-in-one platform that supercharges your workflow —
          from idea to production in record time. No configuration hell. No compromises.
        </p>

        <form className={styles.emailForm} onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your work email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            className={styles.emailInput}
          />
          <button type="submit" className={styles.ctaBtn}>
            Get started free
            <ArrowRight size={16} />
          </button>
        </form>

        <p className={styles.disclaimer}>
          No credit card required · Free 14-day trial · Cancel anytime
        </p>

        <div className={styles.heroActions}>
          <button className={styles.watchDemo}>
            <div className={styles.playIcon}>
              <Play size={12} fill="currentColor" />
            </div>
            Watch 2-min demo
          </button>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.dashboardMock}>
            <div className={styles.mockHeader}>
              <div className={styles.mockDots}>
                <span className={styles.dot} style={{ background: '#ff5f57' }} />
                <span className={styles.dot} style={{ background: '#febc2e' }} />
                <span className={styles.dot} style={{ background: '#28c840' }} />
              </div>
              <div className={styles.mockTitle}>NovaSpark Dashboard</div>
              <div />
            </div>
            <div className={styles.mockBody}>
              <div className={styles.mockSidebar}>
                {['Overview', 'Projects', 'Analytics', 'Deploy', 'Settings'].map((item) => (
                  <div key={item} className={styles.mockSidebarItem}>{item}</div>
                ))}
              </div>
              <div className={styles.mockContent}>
                <div className={styles.mockStats}>
                  {[
                    { label: 'Deployments', value: '1,284', color: '#6C63FF' },
                    { label: 'Uptime', value: '99.99%', color: '#4ade80' },
                    { label: 'Team Members', value: '48', color: '#ff6b9d' },
                    { label: 'Builds Today', value: '312', color: '#00d4ff' },
                  ].map((stat) => (
                    <div key={stat.label} className={styles.mockStatCard}>
                      <div className={styles.mockStatValue} style={{ color: stat.color }}>{stat.value}</div>
                      <div className={styles.mockStatLabel}>{stat.label}</div>
                    </div>
                  ))}
                </div>
                <div className={styles.mockChart}>
                  {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100].map((h, i) => (
                    <div
                      key={i}
                      className={styles.mockBar}
                      style={{ height: `${h}%`, opacity: 0.4 + (i / 12) * 0.6 }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className={styles.glowOrb1} />
          <div className={styles.glowOrb2} />
        </div>
      </div>
    </section>
  );
}
