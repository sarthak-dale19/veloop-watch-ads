import { Play, Coins, Sparkles } from 'lucide-react';
import { formatNumber } from '../utils/format';
import styles from './Sections.module.css';

/** Hero banner: headline, daily goal progress and animated reward illustration. */
export default function Hero({ today, goal }) {
  const pct = Math.min((today / goal) * 100, 100);
  const pctRounded = Math.round(pct);
  const left = Math.max(goal - today, 0);
  const milestones = [50, 100, goal];

  return (
    <section className={styles.hero}>
      <div className={styles.heroText}>
        <h2>Earn VEs,<br /><span>Real</span> Rewards</h2>
        <p>Watch short advertisements and earn VEs. Convert VEs into real cash and withdraw to your linked bank account.</p>
        <div className={styles.progressHead}>
          <b>Daily Earnings Progress</b>
          <span>{formatNumber(today)} / {goal} VEs <em className={styles.pctBadge}>{pctRounded}%</em></span>
        </div>
        <div className={styles.track} role="progressbar" aria-valuenow={today} aria-valuemax={goal}>
          <div className={styles.fill} style={{ width: `${pct}%` }} />
        </div>
        <div className={styles.milestoneRow}>
          <small>{left > 0 ? `Only ${left} VEs away from your daily goal` : 'Daily goal reached! Great work 🎉'}</small>
          <div className={styles.milestones}>
            {milestones.map((m) => (
              <span key={m} className={today >= m ? styles.milestoneDone : ''}>{today >= m ? '✓' : ''} {m}</span>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.art} aria-hidden="true">
        <div className={styles.screen}><span className={styles.playBtn}><Play size={24} fill="#fff" /></span></div>
        <div className={styles.coin}><Coins size={26} /></div>
        <Sparkles className={`${styles.spark} ${styles.s1}`} size={16} />
        <Sparkles className={`${styles.spark} ${styles.s2}`} size={12} />
      </div>
    </section>
  );
}
