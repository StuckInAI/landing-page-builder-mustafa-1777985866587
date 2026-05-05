import { Zap, Twitter, Github, Linkedin, Mail } from 'lucide-react';
import styles from './Footer.module.css';

const FOOTER_LINKS = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Resources: ['Docs', 'API Reference', 'Status', 'Support'],
  Legal: ['Privacy', 'Terms', 'Cookies', 'GDPR'],
};

const SOCIALS = [
  { icon: Twitter, label: 'Twitter' },
  { icon: Github, label: 'GitHub' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Mail, label: 'Email' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logoRow}>
              <div className={styles.logoIcon}>
                <Zap size={18} fill="white" color="white" />
              </div>
              <span className={styles.logoText}>NovaSpark</span>
            </div>
            <p className={styles.tagline}>
              Build faster, ship smarter. The platform trusted by thousands of teams worldwide.
            </p>
            <div className={styles.socials}>
              {SOCIALS.map(({ icon: Icon, label }) => (
                <a key={label} href="#" className={styles.socialLink} aria-label={label}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className={styles.links}>
            {Object.entries(FOOTER_LINKS).map(([group, items]) => (
              <div key={group} className={styles.linkGroup}>
                <h4 className={styles.groupTitle}>{group}</h4>
                <ul className={styles.linkList}>
                  {items.map((item) => (
                    <li key={item}>
                      <a href="#" className={styles.link}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} NovaSpark, Inc. All rights reserved.
          </p>
          <p className={styles.madeWith}>
            Made with ❤️ for builders everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
