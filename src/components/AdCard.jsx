import { Clock, Timer } from 'lucide-react';
import AdIcon from './AdIcon';
import WatchButton from './WatchButton';
import styles from './Ads.module.css';

/** Single premium advertisement card. */
export default function AdCard({ ad, loading, onWatch, delay = 0 }) {
  const done = ad.status === 'completed';
  return (
    <article className={`${styles.card} ${done ? styles.done : ''}`} style={{ animationDelay: `${delay}ms` }}>
      <div className={styles.thumb} style={{ background: `linear-gradient(135deg, ${ad.gradient[0]}, ${ad.gradient[1]})` }}>
        <span className={styles.sponsored}>Sponsored</span>
        <AdIcon name={ad.iconKey} />
      </div>
      <div className={styles.body}>
        {ad.limited && !done && <span className={styles.limited}><Timer size={12} /> Limited Time Bonus!</span>}
        <h5>{ad.brand}</h5>
        <p>{ad.tagline}</p>
        <div className={styles.meta}>
          <span><Clock size={13} /> {ad.duration} sec</span>
          <span className={styles.reward}>+{ad.reward} VEs</span>
        </div>
        <span className={`${styles.status} ${done ? styles.watched : ''}`}>
          <i /> {done ? 'Already watched' : 'Available'}
        </span>
      </div>
      <WatchButton state={done ? 'completed' : loading ? 'loading' : 'idle'} onClick={() => onWatch(ad)} />
    </article>
  );
}
