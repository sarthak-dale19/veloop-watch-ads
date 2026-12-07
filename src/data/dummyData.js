// Realistic dummy data – no backend required.
export const userStats = {
  todayEarnings: 96,
  dailyGoal: 150,
  lifetimeEarnings: 12450,
  weeklyEarnings: 1260,
  walletBalance: 2450,
  adsWatchedToday: 5,
  totalCompleted: 5,
  remainingAds: 7,
  streak: 7,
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
  { id: 1, brand: 'FinVerse Pro', reward: 38, time: '10 mins ago' },
  { id: 2, brand: 'StrideX', reward: 25, time: '15 mins ago' },
  { id: 3, brand: 'DriveEZ', reward: 20, time: '25 mins ago' },
  { id: 4, brand: 'Melody Beats', reward: 50, time: '1 hour ago' },
  { id: 5, brand: 'SafeNet VPN', reward: 18, time: '1 hour ago' },
];

export const weekly = [
  { day: 'Mon', value: 120 }, { day: 'Tue', value: 190 }, { day: 'Wed', value: 150 },
  { day: 'Thu', value: 200 }, { day: 'Fri', value: 210 }, { day: 'Sat', value: 215 }, { day: 'Sun', value: 175 },
];

export const navItems = [
  { label: 'Dashboard', icon: 'home' }, { label: 'Watch Ads', icon: 'play' }, { label: 'Rewards', icon: 'gift' },
  { label: 'Wallet', icon: 'wallet' }, { label: 'History', icon: 'history' }, { label: 'Profile', icon: 'user' },
  { label: 'Settings', icon: 'settings' }, { label: 'Help & Support', icon: 'help' },
];
