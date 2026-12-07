# VELOOP Rewards – Watch Ads Page (Task 04)

## Project Overview
A complete UI/UX redesign of the **Watch Ads** page of VELOOP Rewards, where users earn **VEs** by watching short ads, convert them to cash and withdraw to a linked bank account. Built with dummy data (no backend).

## Features
- Premium hero with daily-earnings progress bar and animated reward illustration
- Animated-counter statistics cards
- 6 sponsored ad cards with reward badge, duration, status and a limited-time bonus tag
- Watch button states: idle (hover shine), loading, disabled, completed
- Simulated ad player with countdown, reward-success animation and instant balance/stat updates
- Loading skeletons, empty ("no ads") and already-watched states
- Reward information banner + bonus banner linking to `/watchAd-bonus`
- Daily streak, recent earnings timeline, weekly earnings chart, How It Works
- Fully responsive (320px → ultra-wide), off-canvas sidebar on mobile, reduced-motion support

## Technology Stack
React 18 · Vite · Bootstrap 5 · CSS Modules · React Icons · Lucide React · React Hooks

## Folder Structure
```
src/
  components/   UI pieces (Hero, StatCard, AdCard, WatchButton, AdModal, ...) + CSS modules
  pages/        WatchAds.jsx, WatchAds.module.css
  hooks/        useCountUp, useAdsData
  data/         dummyData.js
  utils/        constants.js, format.js
  styles/       global.css (design tokens)
  assets/       static assets
```

## Installation Guide
```bash
git clone <your-repo-url>
cd veloop-watch-ads
npm install
```

## Running the Project
```bash
npm run dev       # development
npm run build     # production build
npm run preview   # preview build
```
Ad timers are scaled for demo in `src/utils/constants.js` (`DURATION_SCALE`). Set it to `1` for real durations.

## Live Demo
<your-vercel-or-netlify-url>

## Author
Sarthak Dale – B.Tech CSE, DBATU
