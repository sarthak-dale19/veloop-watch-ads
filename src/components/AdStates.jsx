import { PartyPopper, RefreshCw } from 'lucide-react';
import styles from './Ads.module.css';

/** Skeleton placeholders while ads load. */
export function AdSkeletons({ count = 6 }) {
  return Array.from({ length: count }, (_, i) => <div key={i} className={styles.skeleton} aria-hidden="true" />);
}

/** Shown when no ads are left to watch. */
export function EmptyState({ onRefresh }) {
  return (
    <div className={styles.empty}>
      <PartyPopper size={40} />
      <h4>No ads available right now</h4>
      <p>You've watched every ad for now. New advertisements are added throughout the day — check back soon!</p>
      <button type="button" className={styles.refreshBtn} onClick={onRefresh}><RefreshCw size={15} /> Check again</button>
    </div>
  );
}
