import { Star } from 'lucide-react';
import { type Testimonial } from '@/types';
import styles from './Testimonials.module.css';

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'Loopify',
    avatar: 'SC',
    quote: 'NovaSpark cut our deployment time by 80%. What used to take hours now takes minutes. Our engineers actually enjoy shipping now.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Rivera',
    role: 'Head of Engineering',
    company: 'Quanta AI',
    avatar: 'MR',
    quote: 'The preview environments are a game-changer. Every PR gets its own URL automatically. Code review quality has never been higher.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Priya Patel',
    role: 'VP Engineering',
    company: 'Fintrek',
    avatar: 'PP',
    quote: "We evaluated 5 platforms. NovaSpark was the only one that didn't make us choose between speed and security. SOC 2 out of the box.",
    rating: 5,
  },
  {
    id: 4,
    name: 'Jake Thompson',
    role: 'Founder',
    company: 'BuildFast',
    avatar: 'JT',
    quote: 'Went from idea to production in a single afternoon. The DX is unmatched. I recommend NovaSpark to every startup I advise.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Aisha Okonkwo',
    role: 'Platform Lead',
    company: 'Skyward',
    avatar: 'AO',
    quote: 'Auto-scaling just works. We had a 10x traffic spike during our launch and NovaSpark handled it without a single alert.',
    rating: 5,
  },
  {
    id: 6,
    name: 'Lena Müller',
    role: 'Senior DevOps',
    company: 'CloudMesh',
    avatar: 'LM',
    quote: 'The YAML pipeline config is intuitive and the visual editor is perfect for teammates who prefer GUI. Best of both worlds.',
    rating: 5,
  },
];

const AVATAR_COLORS = [
  '#6C63FF', '#ff6b9d', '#00d4ff', '#4ade80', '#fbbf24', '#a78bfa',
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>Testimonials</div>
          <h2 className={styles.title}>
            Loved by{' '}
            <span className={styles.titleGradient}>engineering teams</span>
          </h2>
          <p className={styles.subtitle}>
            Don't take our word for it — hear from the builders who use NovaSpark every day.
          </p>
        </div>

        <div className={styles.grid}>
          {TESTIMONIALS.map((t, i) => (
            <div key={t.id} className={styles.card}>
              <div className={styles.stars}>
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star key={si} size={14} fill="#fbbf24" color="#fbbf24" />
                ))}
              </div>
              <p className={styles.quote}>"{t.quote}"</p>
              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className={styles.authorName}>{t.name}</div>
                  <div className={styles.authorRole}>
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
