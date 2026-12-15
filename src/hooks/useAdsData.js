import { useCallback, useEffect, useState } from 'react';
import { ads as seedAds, userStats as seedStats, recentEarnings as seedRecent } from '../data/dummyData';

/** Holds dummy ads/stats state and simulates fetching + reward crediting (no backend). */
export default function useAdsData() {
  const [loading, setLoading] = useState(true);
  const [ads, setAds] = useState([]);
  const [stats, setStats] = useState(seedStats);
  const [recent, setRecent] = useState(seedRecent);
  const [streakClaimed, setStreakClaimed] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    const t = setTimeout(() => {
      setAds(seedAds.map((a) => ({ ...a })));
      setLoading(false);
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => load(), [load]);

  const completeAd = useCallback((ad) => {
    setAds((list) => list.map((a) => (a.id === ad.id ? { ...a, status: 'completed' } : a)));
    setStats((s) => ({
      ...s,
      todayEarnings: s.todayEarnings + ad.reward,
      lifetimeEarnings: s.lifetimeEarnings + ad.reward,
      weeklyEarnings: s.weeklyEarnings + ad.reward,
      walletBalance: s.walletBalance + ad.reward,
      adsWatchedToday: s.adsWatchedToday + 1,
      totalCompleted: s.totalCompleted + 1,
      remainingAds: Math.max(s.remainingAds - 1, 0),
    }));
    const txnId = `TXN-${Math.floor(9042 + Math.random() * 900)}`;
    setRecent((r) => [{ id: Date.now(), txnId, brand: ad.brand, reward: ad.reward, date: 'Dec 15', time: 'Just now', status: 'Credited' }, ...r]);
  }, []);

  const claimStreakBonus = useCallback((bonus = 25) => {
    if (streakClaimed) return;
    setStreakClaimed(true);
    setStats((s) => ({
      ...s,
      todayEarnings: s.todayEarnings + bonus,
      lifetimeEarnings: s.lifetimeEarnings + bonus,
      weeklyEarnings: s.weeklyEarnings + bonus,
      walletBalance: s.walletBalance + bonus,
    }));
    const txnId = `TXN-${Math.floor(9042 + Math.random() * 900)}`;
    setRecent((r) => [{ id: Date.now(), txnId, brand: 'Daily Streak Bonus', reward: bonus, date: 'Dec 15', time: 'Just now', status: 'Credited' }, ...r]);
  }, [streakClaimed]);

  return { loading, ads, stats, recent, streakClaimed, completeAd, claimStreakBonus, refresh: load };
}
