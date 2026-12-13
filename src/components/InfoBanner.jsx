import { ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { MIN_WITHDRAWAL } from '../utils/constants';
import styles from './Sections.module.css';

/** Reward information banner + bonus banner (redirects to /watchAd-bonus). */
export default function InfoBanner({ onBonus }) {
  return (
    <>
      <section className={styles.info}>
        <span className={`${styles.chip} ${styles.green}`}><ShieldCheck size={22} /></span>
        <div>
          <h4>Your VEs. Your Rewards.</h4>
          <p>Earn VEs by watching ads. Convert them into real cash and withdraw to your linked bank account once you meet the minimum withdrawal condition ({MIN_WITHDRAWAL} VEs).</p>
        </div>
        <a href="#how" className={styles.ghostBtn}>Learn More</a>
      </section>
      <button type="button" onClick={onBonus} className={styles.bonus}>
        <Zap size={18} /> <b>Bonus Rewards:</b> Complete bonus ads for extra VEs <ArrowRight size={16} />
      </button>
    </>
  );
}
