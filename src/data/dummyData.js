// Realistic dummy data – no backend required.
export const userStats = {
  todayEarnings: 101,
  dailyGoal: 150,
  lifetimeEarnings: 12450,
  weeklyEarnings: 1260,
  lastWeekEarnings: 1068,
  walletBalance: 2450,
  adsWatchedToday: 4,
  totalCompleted: 4,
  remainingAds: 5,
  streak: 5,
};

// iconKey maps to an icon in components/AdIcon.jsx
export const ads = [
  { id: 1, brand: 'FinVerse Pro', tagline: 'The future of smart finance management.', duration: 45, reward: 38, iconKey: 'phone', gradient: ['#6d4aff', '#b18cff'], status: 'available', limited: false },
  { id: 2, brand: 'StrideX', tagline: 'Step up your game with ultimate comfort.', duration: 30, reward: 25, iconKey: 'shoe', gradient: ['#10b981', '#6ee7b7'], status: 'available', limited: false },
  { id: 3, brand: 'Melody Beats', tagline: 'Feel every beat. Anytime. Anywhere.', duration: 60, reward: 50, iconKey: 'music', gradient: ['#f97316', '#fdba74'], status: 'available', limited: true },
  { id: 4, brand: 'DriveEZ', tagline: 'Book rides easier than ever before.', duration: 40, reward: 20, iconKey: 'car', gradient: ['#3b82f6', '#93c5fd'], status: 'available', limited: false },
  { id: 5, brand: 'SafeNet VPN', tagline: 'Secure. Private. Lightning fast.', duration: 30, reward: 18, iconKey: 'shield', gradient: ['#0d9488', '#5eead4'], status: 'available', limited: false },
  { id: 6, brand: 'ShopJoy', tagline: 'Best deals. Big savings. Just for you.', duration: 25, reward: 15, iconKey: 'gift', gradient: ['#7c3aed', '#c4b5fd'], status: 'completed', limited: false },
];

export const recentEarnings = [
  { id: 1, txnId: 'TXN-9041', brand: 'FinVerse Pro', reward: 38, date: 'Dec 15', time: '1:45 PM', status: 'Credited' },
  { id: 2, txnId: 'TXN-9040', brand: 'StrideX', reward: 25, date: 'Dec 15', time: '1:30 PM', status: 'Credited' },
  { id: 3, txnId: 'TXN-9039', brand: 'DriveEZ', reward: 20, date: 'Dec 15', time: '1:10 PM', status: 'Credited' },
  { id: 4, txnId: 'TXN-9038', brand: 'SafeNet VPN', reward: 18, date: 'Dec 15', time: '12:40 PM', status: 'Credited' },
];

export const weekly = [
  { day: 'Mon', date: 'Dec 9', value: 120 },
  { day: 'Tue', date: 'Dec 10', value: 190 },
  { day: 'Wed', date: 'Dec 11', value: 150 },
  { day: 'Thu', date: 'Dec 12', value: 200 },
  { day: 'Fri', date: 'Dec 13', value: 210 },
  { day: 'Sat', date: 'Dec 14', value: 215 },
  { day: 'Sun', date: 'Dec 15', value: 175 },
];

export const navItems = [
  { label: 'Dashboard', icon: 'home' }, { label: 'Watch Ads', icon: 'play' }, { label: 'Rewards', icon: 'gift' },
  { label: 'Wallet', icon: 'wallet' }, { label: 'History', icon: 'history' }, { label: 'Profile', icon: 'user' },
  { label: 'Settings', icon: 'settings' }, { label: 'Help & Support', icon: 'help' },
];
