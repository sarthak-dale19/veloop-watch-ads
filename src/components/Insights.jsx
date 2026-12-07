import { Flame, CheckCircle2, Gift } from 'lucide-react';
import { weekly } from '../data/dummyData';
import { formatNumber } from '../utils/format';
import styles from './Sections.module.css';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/** Daily streak tracker. */
export function Streak({ days }) {
  return (
    <div className={styles.panel}>
      <h6><Flame size={16} color="#ff9f43" /> Daily Streak</h6>
      <div className={styles.streakTop}><h3>{days} <small>Days</small></h3><Gift size={46} color="#a78bfa" /></div>
      <p className={styles.muted}>Keep it up!</p>
      <div className={styles.days}>{DAYS.map((d, i) => <span key={i} className={i < days ? styles.on : ''}>{d}</span>)}</div>
    </div>
  );
}

/** Recent earnings timeline. */
export function RecentEarnings({ items }) {
  return (
    <div className={styles.panel}>
      <h6>Recent Earnings <a href="#!" onClick={(e) => e.preventDefault()}>View all</a></h6>
      <ul className={styles.list}>
        {items.map((r) => (
          <li key={r.id}><CheckCircle2 size={15} color="#34d399" /><span>{r.brand}<small>{r.time}</small></span><b>+{r.reward} VEs</b></li>
        ))}
      </ul>
    </div>
  );
}

/** Weekly earnings bar chart (pure CSS). */
export function WeeklyEarnings({ total }) {
  const max = Math.max(...weekly.map((w) => w.value));
  return (
    <div className={styles.panel}>
      <h6>Weekly Earnings</h6>
      <h3>{formatNumber(total)} <small>VEs</small> <em className={styles.up}>+18% vs last week</em></h3>
      <div className={styles.bars}>
        {weekly.map((w, i) => (
          <div key={w.day}><i className={i === weekly.length - 1 ? styles.peak : ''} style={{ height: `${(w.value / max) * 100}%` }} /><span>{w.day}</span></div>
        ))}
      </div>
    </div>
  );
}
