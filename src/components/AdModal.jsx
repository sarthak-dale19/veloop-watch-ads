import { useEffect, useState } from 'react';
import { X, CheckCircle2, Coins } from 'lucide-react';
import AdIcon from './AdIcon';
import { DURATION_SCALE } from '../utils/constants';
import styles from './Ads.module.css';

/** Simulated ad player: countdown -> reward success state. Closing early forfeits the reward. */
export default function AdModal({ ad, onClose, onClaim }) {
  const total = Math.max(Math.round(ad.duration * DURATION_SCALE), 3);
  const [left, setLeft] = useState(total);
  const finished = left <= 0;

  useEffect(() => {
    if (finished) return undefined;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left, finished]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <div className={styles.modal}>
        <button className={styles.close} onClick={onClose} aria-label="Close"><X size={18} /></button>
        {!finished ? (
          <>
            <div className={styles.player} style={{ background: `linear-gradient(135deg, ${ad.gradient[0]}, ${ad.gradient[1]})` }}>
              <AdIcon name={ad.iconKey} size={56} />
              <strong>{ad.brand}</strong>
            </div>
            <div className={styles.timerTrack}><div style={{ width: `${((total - left) / total) * 100}%` }} /></div>
            <p className={styles.timerText}>Reward unlocks in <b>{left}s</b> — stay on this screen</p>
          </>
        ) : (
          <div className={styles.success}>
            <div className={styles.burst}><CheckCircle2 size={64} /></div>
            <h3>Reward Earned!</h3>
            <p className={styles.big}><Coins size={22} /> +{ad.reward} VEs</p>
            <p>Added to your wallet instantly.</p>
            <button className={`${styles.btn} ${styles.idle}`} onClick={() => onClaim(ad)}>Awesome!</button>
          </div>
        )}
      </div>
    </div>
  );
}
