import { FaMobileAlt, FaRunning, FaHeadphones, FaCar, FaShieldAlt, FaGift } from 'react-icons/fa';

const ICONS = { phone: FaMobileAlt, shoe: FaRunning, music: FaHeadphones, car: FaCar, shield: FaShieldAlt, gift: FaGift };

/** Renders the illustration icon for an advertisement. */
export default function AdIcon({ name, size = 34 }) {
  const Icon = ICONS[name] || FaGift;
  return <Icon size={size} aria-hidden="true" />;
}
