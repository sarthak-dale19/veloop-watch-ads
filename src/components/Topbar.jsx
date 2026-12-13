import { useState, useEffect, useRef } from 'react';
import { Bell, Menu, Coins, ChevronDown, Wallet, User, Settings, HelpCircle, Check } from 'lucide-react';
import { formatNumber } from '../utils/format';
import styles from './Layout.module.css';

const PAGE_SUBTITLES = {
  'Dashboard': 'Overview of your VELOOP activity',
  'Watch Ads': 'Watch ads and earn VEs',
  'Rewards': 'Claim bonuses and daily milestones',
  'Wallet': 'Manage your VEs and withdrawals',
  'History': 'Your recent ad views and payouts',
  'Profile': 'Manage your account details',
  'Settings': 'Customize your preferences',
  'Help & Support': 'FAQs and customer support',
};

/** Page title, notifications, wallet balance chip and avatar with working dropdowns. */
export default function Topbar({ balance, onMenu, activePage = 'Watch Ads', onNavigate }) {
  const [openMenu, setOpenMenu] = useState(null); // 'notif' | 'balance' | 'profile' | null
  const [unread, setUnread] = useState(true);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpenMenu(null);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const toggle = (name) => setOpenMenu((prev) => (prev === name ? null : name));
  const go = (page) => { setOpenMenu(null); onNavigate?.(page); };

  return (
    <header className={styles.topbar} ref={wrapRef}>
      <button type="button" className={styles.menuBtn} onClick={onMenu} aria-label="Open menu"><Menu size={22} /></button>
      <div className={styles.title}>
        <h1>{activePage}</h1>
        <p>{PAGE_SUBTITLES[activePage] || 'Watch ads and earn VEs'}</p>
      </div>

      <div className={styles.dropWrap}>
        <button type="button" className={styles.iconBtn} onClick={() => toggle('notif')} aria-label="Notifications" aria-expanded={openMenu === 'notif'}>
          <Bell size={19} />{unread && <i className={styles.dot} />}
        </button>
        {openMenu === 'notif' && (
          <div className={styles.dropdown} role="menu">
            <div className={styles.dropHead}>
              <b>Notifications</b>
              {unread && <button type="button" onClick={() => setUnread(false)}><Check size={12} /> Mark read</button>}
            </div>
            <div className={styles.dropItem}><span>🎉</span><div><b>Daily Streak Bonus</b><small>5-day streak active! +15 VEs bonus.</small></div></div>
            <div className={styles.dropItem}><span>⚡</span><div><b>New Bonus Ads</b><small>3 high-reward ads are available now.</small></div></div>
          </div>
        )}
      </div>

      <div className={styles.dropWrap}>
        <button type="button" className={styles.balance} onClick={() => toggle('balance')} aria-expanded={openMenu === 'balance'}>
          <Coins size={16} color="#ffc247" /> {formatNumber(balance)} VEs <ChevronDown size={14} />
        </button>
        {openMenu === 'balance' && (
          <div className={styles.dropdown} role="menu">
            <div className={styles.dropHead}><b>Wallet Balance</b></div>
            <div className={styles.dropStat}><span>Available</span><strong>{formatNumber(balance)} VEs</strong></div>
            <button type="button" className={styles.dropAction} onClick={() => go('Wallet')}><Wallet size={14} /> Open Wallet & Withdraw</button>
          </div>
        )}
      </div>

      <div className={styles.dropWrap}>
        <button type="button" className={styles.avatar} onClick={() => toggle('profile')} aria-label="Profile menu" aria-expanded={openMenu === 'profile'}>SD</button>
        {openMenu === 'profile' && (
          <div className={styles.dropdown} role="menu">
            <div className={styles.dropHead}><b>Sarthak D.</b><small>Pro Member</small></div>
            <button type="button" className={styles.dropLink} onClick={() => go('Profile')}><User size={14} /> Profile</button>
            <button type="button" className={styles.dropLink} onClick={() => go('Settings')}><Settings size={14} /> Settings</button>
            <button type="button" className={styles.dropLink} onClick={() => go('Help & Support')}><HelpCircle size={14} /> Help & Support</button>
          </div>
        )}
      </div>
    </header>
  );
}
