import { UserPlus, Settings, Rocket } from 'lucide-react';
import styles from './HowItWorks.module.css';

const STEPS = [
  {
    step: '01',
    icon: UserPlus,
    title: 'Create your workspace',
    description: 'Sign up in seconds and invite your team. No credit card needed. Connect your Git repo and you\'re ready.',
    color: '#6C63FF',
  },
  {
    step: '02',
    icon: Settings,
    title: 'Configure your pipeline',
    description: 'Use our visual builder or YAML config to define your build, test, and deploy workflow. Hundreds of integrations available.',
    color: '#ff6b9d',
  },
  {
    step: '03',
    icon: Rocket,
    title: 'Deploy with confidence',
    description: 'Push code and watch it fly. Automatic previews, zero-downtime deploys, and instant rollbacks keep you in control.',
    color: '#00d4ff',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>How it works</div>
          <h2 className={styles.title}>
            Up and running in{' '}
            <span className={styles.titleGradient}>3 simple steps</span>
          </h2>
          <p className={styles.subtitle}>
            From zero to production in minutes, not months.
          </p>
        </div>

        <div className={styles.steps}>
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.step} className={styles.stepWrapper}>
                <div className={styles.stepCard}>
                  <div className={styles.stepNumber} style={{ color: step.color }}>
                    {step.step}
                  </div>
                  <div
                    className={styles.stepIconWrap}
                    style={{
                      background: `${step.color}15`,
                      border: `1px solid ${step.color}30`,
                    }}
                  >
                    <Icon size={24} style={{ color: step.color }} />
                  </div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.description}</p>
                </div>
                {index < STEPS.length - 1 && (
                  <div className={styles.connector}>
                    <div className={styles.connectorLine} />
                    <div className={styles.connectorArrow} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
