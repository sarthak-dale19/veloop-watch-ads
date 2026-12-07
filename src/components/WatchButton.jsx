import { Play, Check, Loader2 } from 'lucide-react';
import styles from './Ads.module.css';

const LABELS = { idle: 'Watch Advertisement', loading: 'Loading…', completed: 'Completed', disabled: 'Unavailable' };

/** CTA with idle / loading / disabled / completed states and a hover shine. */
export default function WatchButton({ state = 'idle', onClick }) {
  return (
    <button type="button" className={`${styles.btn} ${styles[state]}`} onClick={onClick}
            disabled={state !== 'idle'} aria-busy={state === 'loading'}>
      {state === 'loading' ? <Loader2 size={16} className={styles.spin} /> : state === 'completed' ? <Check size={16} /> : <Play size={16} />}
      {LABELS[state]}
    </button>
  );
}
