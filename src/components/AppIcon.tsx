import React from 'react';
import {
  BarChart3,
  Bell,
  Bike,
  Building2,
  Bus,
  CalendarClock,
  Car,
  Coins,
  CreditCard,
  Droplets,
  Flame,
  Gauge,
  Gift,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Home,
  IndianRupee,
  Landmark,
  Lightbulb,
  MonitorPlay,
  Phone,
  Plane,
  QrCode,
  Settings,
  ShieldCheck,
  Smartphone,
  Ticket,
  TrainFront,
  Tv,
  User,
  Users,
  Wallet,
  WalletCards,
  Wifi,
  Zap,
  Cylinder,
} from 'lucide-react-native';

const ICON_MAP = {
  smartphone: Smartphone,
  home: Home,
  lightbulb: Lightbulb,
  'calendar-clock': CalendarClock,
  'wallet-cards': WalletCards,
  wallet: Wallet,
  'bar-chart-3': BarChart3,
  coins: Coins,
  gauge: Gauge,
  bike: Bike,
  car: Car,
  'heart-pulse': HeartPulse,
  'shield-check': ShieldCheck,
  plane: Plane,
  'train-front': TrainFront,
  bus: Bus,
  ticket: Ticket,
  phone: Phone,
  landmark: Landmark,
  'indian-rupee': IndianRupee,
  'building-2': Building2,
  'qr-code': QrCode,
  gift: Gift,
  users: Users,
  settings: Settings,
  user: User,
  tv: Tv,
  'monitor-play': MonitorPlay,
  flame: Flame,
  droplets: Droplets,
  wifi: Wifi,
  'credit-card': CreditCard,
  'graduation-cap': GraduationCap,
  cylinder: Cylinder,
  'heart-handshake': HeartHandshake,
  zap: Zap,
  bell: Bell,
} as const;

interface AppIconProps {
  name: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export const AppIcon: React.FC<AppIconProps> = React.memo(
  ({ name, size = 24, color = '#FFFFFF', strokeWidth = 2 }) => {
    const IconComponent = ICON_MAP[name as keyof typeof ICON_MAP] ?? Zap;
    return <IconComponent size={size} color={color} strokeWidth={strokeWidth} />;
  }
);
