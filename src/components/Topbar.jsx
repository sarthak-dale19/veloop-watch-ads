import { Bell, Menu, Coins, ChevronDown } from 'lucide-react';
import { formatNumber } from '../utils/format';
import styles from './Layout.module.css';

/** Page title, notifications, wallet balance chip and avatar. */
export default function Topbar({ balance, onMenu }) {
  return (
    <header className={styles.topbar}>
      <button className={styles.menuBtn} onClick={onMenu} aria-label="Open menu"><Menu size={22} /></button>
      <div className={styles.title}>
        <h1>Watch Ads</h1>
        <p>Watch ads and earn VEs</p>
      </div>
      <button className={styles.iconBtn} aria-label="Notifications"><Bell size={19} /><i className={styles.dot} /></button>
      <div className={styles.balance}><Coins size={16} color="#ffc247" /> {formatNumber(balance)} VEs <ChevronDown size={14} /></div>
      <div className={styles.avatar}>SD</div>
    </header>
  );
}
