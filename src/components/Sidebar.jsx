import { Home, PlayCircle, Gift, Wallet, History, User, Settings, HelpCircle, Crown, ArrowRight } from 'lucide-react';
import { navItems } from '../data/dummyData';
import styles from './Layout.module.css';

const ICONS = { home: Home, play: PlayCircle, gift: Gift, wallet: Wallet, history: History, user: User, settings: Settings, help: HelpCircle };

/** App navigation. Becomes an off-canvas drawer below 992px. */
export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div className={`${styles.backdrop} ${open ? styles.show : ''}`} onClick={onClose} />
      <aside className={`${styles.sidebar} ${open ? styles.open : ''}`}>
        <div className={styles.logo}><span className={styles.logoMark}>V</span> VELOOP <small>REWARDS</small></div>
        <nav>
          {navItems.map(({ label, icon }) => {
            const Icon = ICONS[icon];
            return (
              <a key={label} href="#!" onClick={(e) => e.preventDefault()}
                 className={`${styles.link} ${label === 'Watch Ads' ? styles.active : ''}`}
                 aria-current={label === 'Watch Ads' ? 'page' : undefined}>
                <Icon size={18} /> {label}
              </a>
            );
          })}
        </nav>
        <div className={styles.premium}>
          <b><Crown size={16} color="#ffc247" /> Go Premium</b>
          <p>Higher earnings, exclusive offers and more.</p>
          <button type="button">Upgrade Now <ArrowRight size={14} /></button>
        </div>
        <p className={styles.copy}>© 2026 VELOOP Rewards. All rights reserved.</p>
      </aside>
    </>
  );
}
