import { Flame, CheckCircle2, Gift, TrendingUp } from 'lucide-react';
import { weekly } from '../data/dummyData';
import { formatNumber } from '../utils/format';
import styles from './Sections.module.css';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/** Daily streak tracker. */
export function Streak({ days }) {
  const nextMilestone = 7;
  const remaining = Math.max(nextMilestone - days, 0);
  return (
    <div className={`${styles.panel} ${styles.streakPanel}`}>
      <h6>
        <span className={styles.titleIcon}><Flame size={16} color="#ff9f43" /> Daily Streak</span>
        <span className={styles.streakBadge}>{days >= 5 ? 'On Fire 🔥' : 'Active'}</span>
      </h6>
      <div className={styles.streakTop}>
        <div>
          <h3>{days} <small>Days</small></h3>
          <p className={styles.muted}>{remaining > 0 ? `${remaining} days to +50 VEs bonus` : 'Weekly bonus unlocked!'}</p>
        </div>
        <div className={styles.streakGift}><Gift size={32} color="#ffc247" /></div>
      </div>
      <div className={styles.days}>
        {DAYS.map((d, i) => (
          <div key={i} className={`${styles.dayCol} ${i < days ? styles.dayOn : ''}`}>
            <span>{i < days ? '✓' : d}</span>
            <small>{d}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Recent earnings timeline. */
export function RecentEarnings({ items, onViewAll }) {
  return (
    <div className={styles.panel}>
      <h6>
        <span>Recent Earnings</span>
        <button type="button" className={styles.linkBtn} onClick={onViewAll}>View all</button>
      </h6>
      <ul className={styles.list}>
        {items.slice(0, 4).map((r) => (
          <li key={r.id}>
            <span className={styles.itemIcon}><CheckCircle2 size={15} color="#34d399" /></span>
            <span><strong>{r.brand}</strong><small>{r.time}</small></span>
            <b className={styles.earnBadge}>+{r.reward} VEs</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Weekly earnings bar chart (pure CSS, with visible value & day labels). */
export function WeeklyEarnings({ total }) {
  const max = Math.max(...weekly.map((w) => w.value), 1);
  return (
    <div className={styles.panel}>
      <h6>
        <span className={styles.titleIcon}><TrendingUp size={16} color="#a78bfa" /> Weekly Earnings</span>
        <em className={styles.up}>+18% vs last week</em>
      </h6>
      <h3>{formatNumber(total)} <small>VEs</small></h3>
      <div className={styles.bars}>
        {weekly.map((w, i) => {
          const pct = Math.max(Math.round((w.value / max) * 100), 12);
          const isPeak = i === weekly.length - 1;
          return (
            <div key={w.day} className={styles.barCol}>
              <small className={styles.barVal}>{w.value}</small>
              <div className={styles.barTrack}>
                <i className={isPeak ? styles.peak : ''} style={{ height: `${pct}%` }} title={`${w.day}: ${w.value} VEs`} />
              </div>
              <span className={styles.barDay}>{w.day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
