import { useCallback, useEffect, useState } from 'react';
import { ads as seedAds, userStats as seedStats, recentEarnings as seedRecent } from '../data/dummyData';

/** Holds dummy ads/stats state and simulates fetching + reward crediting (no backend). */
export default function useAdsData() {
  const [loading, setLoading] = useState(true);
  const [ads, setAds] = useState([]);
  const [stats, setStats] = useState(seedStats);
  const [recent, setRecent] = useState(seedRecent);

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
    setRecent((r) => [{ id: Date.now(), brand: ad.brand, reward: ad.reward, time: 'Just now' }, ...r].slice(0, 5));
  }, []);

  return { loading, ads, stats, recent, completeAd, refresh: load };
}
