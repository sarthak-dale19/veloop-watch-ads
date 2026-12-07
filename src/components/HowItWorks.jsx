import { PlayCircle, Coins, Banknote, ArrowRight } from 'lucide-react';
import styles from './Sections.module.css';

const STEPS = [
  { icon: PlayCircle, title: 'Watch', text: 'Watch short ads and complete the timer.' },
  { icon: Coins, title: 'Earn', text: 'Earn VEs instantly after completing the ad.' },
  { icon: Banknote, title: 'Withdraw', text: 'Convert VEs to real cash and withdraw to your bank.' },
];

/** 3-step explainer. */
export default function HowItWorks() {
  return (
    <section id="how" className={styles.how}>
      <h6>How It Works</h6>
      <div className={styles.steps}>
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <div key={title} className={styles.step}>
            <span className={styles.num}>{i + 1}</span>
            <div><b>{title}</b><p>{text}</p></div>
            <Icon size={28} className={styles.stepIcon} />
          </div>
        ))}
        <a href="#!" onClick={(e) => e.preventDefault()} className={styles.ghostBtn}>View My Wallet <ArrowRight size={14} /></a>
      </div>
    </section>
  );
}
