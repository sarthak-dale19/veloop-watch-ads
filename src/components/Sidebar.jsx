import { Home, PlayCircle, Gift, Wallet, History, User, Settings, HelpCircle, Crown, ArrowRight } from 'lucide-react';
import { navItems } from '../data/dummyData';
import styles from './Layout.module.css';

const ICONS = { home: Home, play: PlayCircle, gift: Gift, wallet: Wallet, history: History, user: User, settings: Settings, help: HelpCircle };

/** App navigation. Becomes an off-canvas drawer below 992px. */
export default function Sidebar({ open, onClose, activePage = 'Watch Ads', onNavigate, onUpgrade }) {
  const handleNav = (e, label) => {
    e.preventDefault();
    onNavigate?.(label);
    onClose?.();
  };

  return (
    <>
      <div className={`${styles.backdrop} ${open ? styles.show : ''}`} onClick={onClose} />
      <aside className={`${styles.sidebar} ${open ? styles.open : ''}`}>
        <div className={styles.logo}><span className={styles.logoMark}>V</span> VELOOP <small>REWARDS</small></div>
        <nav>
          {navItems.map(({ label, icon }) => {
            const Icon = ICONS[icon];
            const isActive = label === activePage;
            return (
              <a key={label} href={`#${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} onClick={(e) => handleNav(e, label)}
                 className={`${styles.link} ${isActive ? styles.active : ''}`}
                 aria-current={isActive ? 'page' : undefined}>
                <Icon size={18} /> {label}
              </a>
            );
          })}
        </nav>
        <div className={styles.premium}>
          <b><Crown size={16} color="#ffc247" /> Go Premium</b>
          <p>Higher earnings, exclusive offers and more.</p>
          <button type="button" onClick={() => { onUpgrade?.(); onClose?.(); }}>Upgrade Now <ArrowRight size={14} /></button>
        </div>
        <p className={styles.copy}>© 2026 VELOOP Rewards. All rights reserved.</p>
      </aside>
    </>
  );
}
