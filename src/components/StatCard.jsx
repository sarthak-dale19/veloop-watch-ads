import useCountUp from '../hooks/useCountUp';
import { formatNumber } from '../utils/format';
import styles from './Sections.module.css';

/** Statistic card with animated counter. `tone` colours the icon chip. */
export default function StatCard({ icon: Icon, label, value, suffix, note, tone = 'primary' }) {
  const animated = useCountUp(value);
  return (
    <div className={styles.stat}>
      <span className={`${styles.chip} ${styles[tone]}`}><Icon size={20} /></span>
      <div>
        <p>{label}</p>
        <h3>{formatNumber(animated)} {suffix && <small>{suffix}</small>}</h3>
        <em>{note}</em>
      </div>
    </div>
  );
}
