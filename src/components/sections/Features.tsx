import { Zap, Shield, BarChart2, GitBranch, Globe, Cpu } from 'lucide-react';
import { type Feature } from '@/types';
import styles from './Features.module.css';

const FEATURES: Feature[] = [
  {
    icon: 'Zap',
    title: 'Blazing Fast Deploys',
    description: 'Deploy your entire stack in seconds with our edge-optimized pipeline. Zero downtime, instant rollbacks.',
    color: '#fbbf24',
  },
  {
    icon: 'Shield',
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified. End-to-end encryption, SSO, RBAC, and audit logs out of the box.',
    color: '#4ade80',
  },
  {
    icon: 'BarChart2',
    title: 'Real-time Analytics',
    description: 'Get instant insights with live dashboards, custom metrics, and automated anomaly detection.',
    color: '#6C63FF',
  },
  {
    icon: 'GitBranch',
    title: 'Git-Native Workflow',
    description: 'Preview environments for every pull request. Merge with confidence using automated quality gates.',
    color: '#ff6b9d',
  },
  {
    icon: 'Globe',
    title: 'Global Edge Network',
    description: '300+ PoPs worldwide. Serve your users from the nearest location with sub-10ms response times.',
    color: '#00d4ff',
  },
  {
    icon: 'Cpu',
    title: 'AI-Powered Scaling',
    description: 'Let our ML engine predict traffic spikes and auto-scale your infrastructure before demand hits.',
    color: '#a78bfa',
  },
];

const ICON_MAP: Record<string, React.ElementType> = {
  Zap,
  Shield,
  BarChart2,
  GitBranch,
  Globe,
  Cpu,
};

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>Features</div>
          <h2 className={styles.title}>
            Everything you need to{' '}
            <span className={styles.titleGradient}>move fast</span>
          </h2>
          <p className={styles.subtitle}>
            Stop juggling a dozen tools. NovaSpark brings your entire stack under one roof
            — without sacrificing power or flexibility.
          </p>
        </div>

        <div className={styles.grid}>
          {FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <div key={feature.title} className={styles.card}>
                <div
                  className={styles.iconWrap}
                  style={{
                    background: `${feature.color}18`,
                    border: `1px solid ${feature.color}30`,
                  }}
                >
                  {Icon && <Icon size={22} style={{ color: feature.color }} />}
                </div>
                <h3 className={styles.cardTitle}>{feature.title}</h3>
                <p className={styles.cardDesc}>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
