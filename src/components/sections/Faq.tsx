import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { type FaqItem } from '@/types';
import clsx from 'clsx';
import styles from './Faq.module.css';

const FAQS: FaqItem[] = [
  {
    question: 'How long does it take to get started?',
    answer: 'You can be up and running in under 5 minutes. Sign up, connect your Git repo, and push your first deploy. No configuration needed to get started.',
  },
  {
    question: 'Do I need a credit card to sign up?',
    answer: 'No. Our Starter plan is completely free and requires no credit card. You only need billing info when you upgrade to a paid plan.',
  },
  {
    question: 'What frameworks and languages are supported?',
    answer: 'NovaSpark supports any language or framework that can run in a container — React, Next.js, Vue, Node.js, Python, Go, Rust, Ruby, and more. If it builds, we ship it.',
  },
  {
    question: 'How does auto-scaling work?',
    answer: 'Our ML-powered auto-scaler monitors traffic patterns in real-time and provisions additional capacity before demand spikes hit. You define min/max replicas and we handle the rest.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely. We are SOC 2 Type II certified, all data is encrypted at rest (AES-256) and in transit (TLS 1.3). You own your data and can export it any time.',
  },
  {
    question: 'Can I switch plans at any time?',
    answer: 'Yes. Upgrade or downgrade instantly from your dashboard. When you upgrade, you are billed prorated from the day of upgrade. When you downgrade, credit is applied to future invoices.',
  },
  {
    question: 'Do you offer on-premise or self-hosted options?',
    answer: 'Enterprise customers can opt for a dedicated private cloud deployment or on-premise installation. Contact our sales team to discuss your specific requirements.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>FAQ</div>
          <h2 className={styles.title}>
            Frequently asked{' '}
            <span className={styles.titleGradient}>questions</span>
          </h2>
          <p className={styles.subtitle}>
            Everything you need to know. Can't find an answer? Chat with our team.
          </p>
        </div>

        <div className={styles.list}>
          {FAQS.map((faq, index) => (
            <div
              key={index}
              className={clsx(styles.item, openIndex === index && styles.itemOpen)}
            >
              <button
                className={styles.question}
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={18}
                  className={clsx(styles.chevron, openIndex === index && styles.chevronOpen)}
                />
              </button>
              {openIndex === index && (
                <div className={styles.answer}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
