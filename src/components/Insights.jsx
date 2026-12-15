import { Flame, CheckCircle2, Gift, TrendingUp } from 'lucide-react';
import { weekly } from '../data/dummyData';
import { formatNumber } from '../utils/format';
import styles from './Sections.module.css';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/** Daily streak tracker with current-day highlight, claimable bonus & milestone preview. */
export function Streak({ days, claimed, onClaim }) {
  const nextMilestone = days < 7 ? 7 : 14;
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
          <p className={styles.muted}>{remaining > 0 ? `${remaining} days to Day ${nextMilestone} (+50 VEs)` : 'Weekly bonus unlocked!'}</p>
        </div>
        <div className={styles.streakGift}><Gift size={28} color="#ffc247" /></div>
      </div>
      <div className={styles.days}>
        {DAYS.map((d, i) => {
          const isDone = i < days;
          const isToday = i === days - 1;
          return (
            <div key={i} className={`${styles.dayCol} ${isDone ? styles.dayOn : ''} ${isToday ? styles.dayToday : ''}`}>
              <span>{isDone ? '✓' : d}</span>
              <small>{isToday ? 'Today' : d}</small>
            </div>
          );
        })}
      </div>
      <div className={styles.streakFooter}>
        <span className={styles.milestonePreview}>Next: Day 7 (+50 VEs) • Day 14 (+120 VEs)</span>
        <button type="button" className={claimed ? styles.claimedBtnSm : styles.claimBtnSm} disabled={claimed} onClick={() => onClaim?.(25)}>
          {claimed ? 'Bonus Claimed ✓' : 'Claim +25 VEs'}
        </button>
      </div>
    </div>
  );
}

/** Recent earnings timeline with transaction ID, date, time, and status. */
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
            <span>
              <strong>{r.brand}</strong>
              <small>{r.date} • {r.time} • {r.txnId}</small>
            </span>
            <div className={styles.earnCol}>
              <b className={styles.earnBadge}>+{r.reward} VEs</b>
              <small className={styles.statusTag}>{r.status || 'Credited'}</small>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Weekly earnings bar chart with date range, daily values, tooltips, and accurate comparison. */
export function WeeklyEarnings({ total, lastWeek = 1068 }) {
  const max = Math.max(...weekly.map((w) => w.value), 1);
  const diffPct = Math.round(((total - lastWeek) / Math.max(lastWeek, 1)) * 100);
  return (
    <div className={styles.panel}>
      <h6>
        <span className={styles.titleIcon}><TrendingUp size={16} color="#a78bfa" /> Weekly Earnings</span>
        <em className={styles.up}>{diffPct >= 0 ? `+${diffPct}%` : `${diffPct}%`} vs last week</em>
      </h6>
      <div className={styles.weekMeta}>
        <h3>{formatNumber(total)} <small>VEs</small></h3>
        <span className={styles.dateRange}>Dec 9 – Dec 15</span>
      </div>
      <div className={styles.bars}>
        {weekly.map((w, i) => {
          const pct = Math.max(Math.round((w.value / max) * 100), 12);
          const isPeak = i === weekly.length - 2;
          return (
            <div key={w.day} className={styles.barCol} tabIndex={0}>
              <div className={styles.barTooltip}>{w.date}: {w.value} VEs</div>
              <small className={styles.barVal}>{w.value}</small>
              <div className={styles.barTrack}>
                <i className={isPeak ? styles.peak : ''} style={{ height: `${pct}%` }} />
              </div>
              <span className={styles.barDay}>{w.day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
