import { Check, X } from 'lucide-react';
import { type PricingPlan } from '@/types';
import clsx from 'clsx';
import styles from './Pricing.module.css';

const PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    period: 'month',
    description: 'Perfect for side projects and solo developers.',
    features: [
      '3 projects',
      '100 deployments/month',
      '1 GB storage',
      'Community support',
      'Basic analytics',
    ],
    cta: 'Start for free',
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 49,
    period: 'month',
    description: 'For growing teams that need more power and collaboration.',
    features: [
      'Unlimited projects',
      'Unlimited deployments',
      '50 GB storage',
      'Priority support',
      'Advanced analytics',
      'Preview environments',
      'Custom domains',
    ],
    cta: 'Start free trial',
    highlighted: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    period: 'month',
    description: 'For large teams with compliance and security needs.',
    features: [
      'Everything in Pro',
      'Unlimited storage',
      'Dedicated support',
      'SSO / SAML',
      'SOC 2 compliance',
      'Custom SLAs',
      'On-prem option',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>Pricing</div>
          <h2 className={styles.title}>
            Simple,{' '}
            <span className={styles.titleGradient}>transparent pricing</span>
          </h2>
          <p className={styles.subtitle}>
            No hidden fees. No surprise bills. Start free and scale as you grow.
          </p>
        </div>

        <div className={styles.grid}>
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={clsx(styles.card, plan.highlighted && styles.highlighted)}
            >
              {plan.highlighted && (
                <div className={styles.popularBadge}>Most popular</div>
              )}
              <div className={styles.planHeader}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <div className={styles.priceRow}>
                  {plan.price === 0 ? (
                    <span className={styles.priceText}>Free</span>
                  ) : (
                    <>
                      <span className={styles.priceCurrency}>$</span>
                      <span className={styles.priceAmount}>{plan.price}</span>
                      <span className={styles.pricePeriod}>/{plan.period}</span>
                    </>
                  )}
                </div>
                <p className={styles.planDesc}>{plan.description}</p>
              </div>

              <ul className={styles.featureList}>
                {plan.features.map((feature) => (
                  <li key={feature} className={styles.featureItem}>
                    <Check size={15} className={styles.checkIcon} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={clsx(styles.ctaBtn, plan.highlighted && styles.ctaBtnHighlighted)}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className={styles.footnote}>
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
