import { useState } from 'react';
import { Wallet, Gift, History, User, Settings, HelpCircle, CheckCircle2, ArrowUpRight, Sparkles, Shield, Bell, PlayCircle, ChevronDown, Crown } from 'lucide-react';
import { formatNumber } from '../utils/format';
import { MIN_WITHDRAWAL } from '../utils/constants';
import styles from './Sections.module.css';

export function DashboardView({ stats, recent, onNavigate }) {
  return (
    <div className={styles.pageStack}>
      <div className={styles.panel}>
        <div className={styles.pageHead}>
          <div>
            <h3>Welcome back, Sarthak</h3>
            <p className={styles.muted}>Here is a quick snapshot of your VELOOP earnings and daily progress.</p>
          </div>
          <button type="button" className={styles.primaryBtn} onClick={() => onNavigate('Watch Ads')}>
            <PlayCircle size={16} /> Watch Ads Now
          </button>
        </div>
        <div className={styles.miniGrid}>
          <div className={styles.miniCard}><span>Wallet Balance</span><b>{formatNumber(stats.walletBalance)} VEs</b></div>
          <div className={styles.miniCard}><span>Today&apos;s Earnings</span><b>{formatNumber(stats.todayEarnings)} VEs</b></div>
          <div className={styles.miniCard}><span>Current Streak</span><b>{stats.streak} Days 🔥</b></div>
          <div className={styles.miniCard}><span>Ads Watched Today</span><b>{stats.adsWatchedToday} Ads</b></div>
        </div>
      </div>

      <div className={styles.panel}>
        <h6>Recent Activity <button type="button" className={styles.linkBtn} onClick={() => onNavigate('History')}>View all</button></h6>
        <ul className={styles.list}>
          {recent.slice(0, 5).map((r) => (
            <li key={r.id}>
              <span className={styles.itemIcon}><CheckCircle2 size={15} color="#34d399" /></span>
              <span><strong>{r.brand}</strong><small>{r.time}</small></span>
              <b className={styles.earnBadge}>+{r.reward} VEs</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function RewardsView({ stats, onNavigate }) {
  const [claimed, setClaimed] = useState({ daily: false, weekend: false });
  return (
    <div className={styles.pageStack}>
      <div className={styles.panel}>
        <h6><Gift size={16} color="#ffc247" /> Bonus Rewards & Milestones</h6>
        <p className={styles.muted}>Complete milestones to unlock extra VEs on top of your ad earnings.</p>
        <div className={styles.rewardList}>
          <div className={styles.rewardRow}>
            <div><b>5-Day Streak Bonus</b><small>Active {stats.streak}-day streak • +25 VEs</small></div>
            <button type="button" className={claimed.daily ? styles.claimedBtn : styles.primaryBtn} disabled={claimed.daily} onClick={() => setClaimed((p) => ({ ...p, daily: true }))}>
              {claimed.daily ? 'Claimed ✓' : 'Claim +25 VEs'}
            </button>
          </div>
          <div className={styles.rewardRow}>
            <div><b>Watch 5 Ads Today</b><small>{stats.adsWatchedToday} / 5 completed • +40 VEs</small></div>
            <button type="button" className={styles.primaryBtn} onClick={() => onNavigate('Watch Ads')}>
              {stats.adsWatchedToday >= 5 && !claimed.weekend ? 'Claim +40 VEs' : 'Watch Ads'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WalletView({ balance }) {
  const [amount, setAmount] = useState(String(MIN_WITHDRAWAL));
  const [status, setStatus] = useState('');
  const canWithdraw = balance >= MIN_WITHDRAWAL && Number(amount) >= MIN_WITHDRAWAL && Number(amount) <= balance;

  const handleWithdraw = (e) => {
    e.preventDefault();
    if (!canWithdraw) return;
    setStatus(`Withdrawal request for ${formatNumber(Number(amount))} VEs submitted to your linked bank account.`);
  };

  return (
    <div className={styles.pageStack}>
      <div className={styles.panel}>
        <h6><Wallet size={16} color="#ffc247" /> Wallet Overview</h6>
        <div className={styles.walletHero}>
          <div><span>Available Balance</span><h2>{formatNumber(balance)} <small>VEs</small></h2></div>
          <div><span>Minimum Withdrawal</span><strong>{formatNumber(MIN_WITHDRAWAL)} VEs</strong></div>
        </div>
        <form className={styles.formGrid} onSubmit={handleWithdraw}>
          <label>
            <span>Withdraw Amount (VEs)</span>
            <input type="number" min={MIN_WITHDRAWAL} max={balance} value={amount} onChange={(e) => setAmount(e.target.value)} />
          </label>
          <button type="submit" className={styles.primaryBtn} disabled={!canWithdraw}>
            <ArrowUpRight size={16} /> Request Withdrawal
          </button>
        </form>
        {status && <p className={styles.successMsg}>{status}</p>}
      </div>
    </div>
  );
}

export function HistoryView({ items }) {
  return (
    <div className={styles.panel}>
      <h6><History size={16} color="#a78bfa" /> Earnings History</h6>
      <ul className={styles.list}>
        {items.map((r) => (
          <li key={r.id}>
            <span className={styles.itemIcon}><CheckCircle2 size={15} color="#34d399" /></span>
            <span><strong>{r.brand}</strong><small>{r.time}</small></span>
            <b className={styles.earnBadge}>+{r.reward} VEs</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProfileView() {
  const [name, setName] = useState('Sarthak Deshmukh');
  const [email, setEmail] = useState('sarthak@veloop.app');
  const [saved, setSaved] = useState(false);

  return (
    <div className={styles.panel}>
      <h6><User size={16} color="#a78bfa" /> Profile Details</h6>
      <form className={styles.formStack} onSubmit={(e) => { e.preventDefault(); setSaved(true); }}>
        <label><span>Full Name</span><input value={name} onChange={(e) => { setName(e.target.value); setSaved(false); }} /></label>
        <label><span>Email Address</span><input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setSaved(false); }} /></label>
        <button type="submit" className={styles.primaryBtn}>Save Changes</button>
        {saved && <p className={styles.successMsg}>Profile updated successfully.</p>}
      </form>
    </div>
  );
}

export function SettingsView() {
  const [prefs, setPrefs] = useState({ notif: true, autoplay: false, sound: true });
  const toggle = (k) => setPrefs((p) => ({ ...p, [k]: !p[k] }));

  return (
    <div className={styles.panel}>
      <h6><Settings size={16} color="#a78bfa" /> Preferences</h6>
      <div className={styles.settingList}>
        <label className={styles.settingRow}><span><Bell size={15} /> Email &amp; Push Notifications</span><input type="checkbox" checked={prefs.notif} onChange={() => toggle('notif')} /></label>
        <label className={styles.settingRow}><span><PlayCircle size={15} /> Auto-play Next Ad</span><input type="checkbox" checked={prefs.autoplay} onChange={() => toggle('autoplay')} /></label>
        <label className={styles.settingRow}><span><Shield size={15} /> Two-Factor Withdrawal Check</span><input type="checkbox" checked={prefs.sound} onChange={() => toggle('sound')} /></label>
      </div>
    </div>
  );
}

export function HelpView() {
  const [openIdx, setOpenIdx] = useState(0);
  const faqs = [
    ['How do I earn VEs?', 'Watch available ads on the Watch Ads page until the timer finishes, then click Claim Reward.'],
    ['When can I withdraw?', `You can request a bank withdrawal once your balance reaches ${MIN_WITHDRAWAL} VEs.`],
    ['Why did my streak reset?', 'Watching at least one ad every 24 hours keeps your daily streak active.'],
  ];

  return (
    <div className={styles.panel}>
      <h6><HelpCircle size={16} color="#a78bfa" /> Help &amp; Support</h6>
      <div className={styles.faqList}>
        {faqs.map(([q, a], i) => (
          <div key={q} className={styles.faqItem}>
            <button type="button" onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
              <span>{q}</span><ChevronDown size={15} />
            </button>
            {openIdx === i && <p>{a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PremiumModal({ onClose }) {
  return (
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHead}><b><Crown size={18} color="#ffc247" /> VELOOP Premium</b><button type="button" onClick={onClose}>✕</button></div>
        <p className={styles.muted}>Unlock 1.5x VE multipliers, priority withdrawals, and exclusive high-reward ads.</p>
        <button type="button" className={styles.primaryBtn} onClick={onClose}><Sparkles size={15} /> Got It</button>
      </div>
    </div>
  );
}
