import { Play, Coins, Sparkles } from 'lucide-react';
import { formatNumber } from '../utils/format';
import styles from './Sections.module.css';

/** Hero banner: headline, daily goal progress and animated reward illustration. */
export default function Hero({ today, goal }) {
  const pct = Math.min((today / goal) * 100, 100);
  const left = Math.max(goal - today, 0);
  return (
    <section className={styles.hero}>
      <div className={styles.heroText}>
        <h2>Earn VEs,<br /><span>Real</span> Rewards</h2>
        <p>Watch short advertisements and earn VEs. Convert VEs into real cash and withdraw to your linked bank account.</p>
        <div className={styles.progressHead}><b>Daily Earnings Progress</b><span>{formatNumber(today)} / {goal} VEs</span></div>
        <div className={styles.track} role="progressbar" aria-valuenow={today} aria-valuemax={goal}>
          <div className={styles.fill} style={{ width: `${pct}%` }} />
        </div>
        <small>{left > 0 ? `Keep going! You're only ${left} VEs away from your daily goal.` : 'Daily goal reached! Great work 🎉'}</small>
      </div>
      <div className={styles.art} aria-hidden="true">
        <div className={styles.screen}><span className={styles.playBtn}><Play size={30} fill="#fff" /></span></div>
        <div className={styles.coin}><Coins size={44} /></div>
        <Sparkles className={`${styles.spark} ${styles.s1}`} size={20} />
        <Sparkles className={`${styles.spark} ${styles.s2}`} size={14} />
      </div>
    </section>
  );
}
