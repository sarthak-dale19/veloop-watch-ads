import { useState } from 'react';
import { Wallet, Layers, PlayCircle, ListChecks, RefreshCw } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import Hero from '../components/Hero';
import StatCard from '../components/StatCard';
import InfoBanner from '../components/InfoBanner';
import AdCard from '../components/AdCard';
import AdModal from '../components/AdModal';
import { AdSkeletons, EmptyState } from '../components/AdStates';
import { Streak, RecentEarnings, WeeklyEarnings } from '../components/Insights';
import HowItWorks from '../components/HowItWorks';
import { DashboardView, RewardsView, WalletView, HistoryView, ProfileView, SettingsView, HelpView, PremiumModal } from '../components/SecondaryPages';
import useAdsData from '../hooks/useAdsData';
import layout from '../components/Layout.module.css';
import styles from './WatchAds.module.css';
import ads$ from '../components/Ads.module.css';

/** Watch Ads page – composes all sections. Data comes from useAdsData (dummy). */
export default function WatchAds() {
  const { loading, ads, stats, recent, streakClaimed, completeAd, claimStreakBonus, refresh } = useAdsData();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [activePage, setActivePage] = useState('Watch Ads');
  const [premiumOpen, setPremiumOpen] = useState(false);

  const availableCount = ads.filter((a) => a.status === 'available').length;

  const handleClaim = (ad) => { completeAd(ad); setActive(null); };

  const renderPage = () => {
    switch (activePage) {
      case 'Dashboard': return <DashboardView stats={stats} recent={recent} onNavigate={setActivePage} />;
      case 'Rewards': return <RewardsView stats={stats} onNavigate={setActivePage} />;
      case 'Wallet': return <WalletView balance={stats.walletBalance} />;
      case 'History': return <HistoryView items={recent} />;
      case 'Profile': return <ProfileView />;
      case 'Settings': return <SettingsView />;
      case 'Help & Support': return <HelpView />;
      default:
        return (
          <>
            <Hero today={stats.todayEarnings} goal={stats.dailyGoal} />

            <section className={styles.stats}>
              <StatCard icon={Wallet} label="Today's Earnings" value={stats.todayEarnings} suffix="VEs" note="Matches today's credited ads" tone="green" />
              <StatCard icon={Layers} label="Lifetime Earnings" value={stats.lifetimeEarnings} suffix="VEs" note="Total earned (incl. withdrawn)" tone="gold" />
              <StatCard icon={PlayCircle} label="Ads Watched Today" value={stats.adsWatchedToday} note="↑ 2 vs yesterday" tone="primary" />
              <StatCard icon={ListChecks} label="Remaining Ads" value={stats.remainingAds} note="Start watching now!" tone="blue" />
            </section>

            <InfoBanner onBonus={() => setActivePage('Rewards')} />

            <section aria-labelledby="ads-title">
              <div className={styles.sectionHead}>
                <h2 id="ads-title">Available Ads {!loading && <span>{availableCount} Ads Available</span>}</h2>
                <button type="button" className={ads$.refreshBtn} onClick={refresh} disabled={loading}>
                  <RefreshCw size={14} className={loading ? ads$.spin : ''} /> Refresh
                </button>
              </div>
              {!loading && availableCount === 0 ? (
                <EmptyState onRefresh={refresh} />
              ) : (
                <div className={ads$.grid}>
                  {loading ? <AdSkeletons /> : ads.map((ad, i) => <AdCard key={ad.id} ad={ad} delay={i * 60} onWatch={setActive} />)}
                </div>
              )}
            </section>

            <section className={styles.insights}>
              <Streak days={stats.streak} claimed={streakClaimed} onClaim={claimStreakBonus} />
              <RecentEarnings items={recent} onViewAll={() => setActivePage('History')} />
              <WeeklyEarnings total={stats.weeklyEarnings} lastWeek={stats.lastWeekEarnings} />
            </section>

            <HowItWorks />
          </>
        );
    }
  };

  return (
    <div className={layout.shell}>
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} activePage={activePage} onNavigate={setActivePage} onUpgrade={() => setPremiumOpen(true)} />
      <main className={layout.main}>
        <Topbar balance={stats.walletBalance} onMenu={() => setMenuOpen(true)} activePage={activePage} onNavigate={setActivePage} />
        <div className={styles.content}>
          {renderPage()}
        </div>
      </main>
      {active && <AdModal ad={active} onClose={() => setActive(null)} onClaim={handleClaim} />}
      {premiumOpen && <PremiumModal onClose={() => setPremiumOpen(false)} />}
    </div>
  );
}
