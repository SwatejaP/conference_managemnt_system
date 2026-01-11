import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>

      {/* Hero Section */}
      <div className={styles.heroSection}>
        <div className={styles.enterprisePill}>
          New: Enterprise Scheduling
        </div>
        <h1 className={styles.heroTitle}>
          Simplifying Workspace <span className={styles.highlight}>Management</span>
        </h1>
        <p className={styles.heroSubtitle}>
          The professional solution for modern teams. Book rooms, manage schedules, and optimize your office resources with ease.
        </p>
        <div className={styles.heroActions}>
          <Link href="/login" className="btn-primary">
            Get Started
          </Link>
          <Link href="/register" className="btn-secondary">
            Create Account
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className={styles.featuresGrid}>
        {[
          { title: 'Instant Booking', desc: 'Secure meeting spaces in seconds with our real-time availability engine.' },
          { title: 'Conflict Resolution', desc: 'Automated scheduling prevents double-bookings and resource clashes.' },
          { title: 'Team Management', desc: 'Admin controls to manage roles, permissions, and access levels.' }
        ].map((feature, i) => (
          <div key={i} className={styles.featureCard}>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
