import React from 'react';
import Svg, {
  Circle,
  Defs,
  G,
  LinearGradient,
  Path,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

/* ---------- MONEY TRANSFER CIRCULAR ILLUSTRATED ICONS ---------- */

export const ToMobileCircleIcon: React.FC = React.memo(() => (
  <Svg width={30} height={32} viewBox="0 0 32 34">
    <G transform="rotate(-12 16 17)">
      <Rect x={7} y={3} width={18} height={28} rx={4} fill="#EDE9FE" />
      <Rect x={10} y={6.5} width={12} height={19} rx={1.5} fill="#C4B5FD" />
      <Path
        d="M13 11.5 C12.5 13 13.8 16.5 15.8 18.5 C17.5 20 19.5 20.5 20.5 19.5 L19.2 17.8 C18.8 17.5 18.2 17.8 17.8 18.1 C16.7 17.3 15.5 15.8 14.9 14.4 C15.3 14.1 15.5 13.5 15.2 13.1 L13.8 11.3 Z"
        fill="#5303A7"
      />
      <Circle cx={16} cy={28} r={1.2} fill="#5303A7" />
    </G>
  </Svg>
));

export const ToBankCircleIcon: React.FC = React.memo(() => (
  <Svg width={32} height={30} viewBox="0 0 32 30">
    <Path d="M4 11 L16 3 L28 11 Z" fill="#EDE9FE" />
    <Rect x={5} y={11} width={22} height={2.5} rx={1} fill="#C4B5FD" />
    <Rect x={7} y={14} width={3.6} height={10} rx={0.8} fill="#EDE9FE" />
    <Rect x={14.2} y={14} width={3.6} height={10} rx={0.8} fill="#EDE9FE" />
    <Rect x={21.4} y={14} width={3.6} height={10} rx={0.8} fill="#EDE9FE" />
    <Rect x={4} y={24} width={24} height={3} rx={1.2} fill="#C4B5FD" />
  </Svg>
));

export const WalletCircleIcon: React.FC = React.memo(() => (
  <Svg width={32} height={30} viewBox="0 0 32 30">
    <Rect x={6} y={4} width={18} height={11} rx={2} fill="#C4B5FD" transform="rotate(-10 15 9)" />
    <SvgText x={11} y={11} fontSize={7.5} fontWeight="bold" fill="#5303A7">₹</SvgText>
    <Rect x={4} y={9} width={24} height={17} rx={4} fill="#EDE9FE" />
    <Rect x={19} y={14} width={10} height={7} rx={3.5} fill="#8B5CF6" />
    <Circle cx={22.2} cy={17.5} r={1.4} fill="#FFFFFF" />
  </Svg>
));

export const CheckBalanceCircleIcon: React.FC = React.memo(() => (
  <Svg width={28} height={30} viewBox="0 0 28 30">
    <Rect x={4} y={2} width={20} height={25} rx={4} fill="#C4B5FD" />
    <Rect x={6.5} y={5} width={15} height={19} rx={2.5} fill="#EDE9FE" />
    <SvgText x={9.8} y={19.5} fontSize={14} fontWeight="900" fill="#5303A7">₹</SvgText>
  </Svg>
));

/* ---------- RECHARGE & BILLS ILLUSTRATED ICONS ---------- */

export const MobileRechargeArt: React.FC = React.memo(() => (
  <Svg width={26} height={34} viewBox="0 0 26 34">
    <Rect x={3} y={2} width={20} height={30} rx={4} fill="#3B82F6" />
    <Rect x={5.5} y={5} width={15} height={22} rx={2} fill="#1E3A8A" />
    <Path d="M14.5 9 L9 17 H13 L11.5 23 L17 15 H13 Z" fill="#FACC15" />
    <Circle cx={13} cy={29.5} r={1.2} fill="#BFDBFE" />
  </Svg>
));

export const RentHouseArt: React.FC = React.memo(() => (
  <Svg width={34} height={32} viewBox="0 0 34 32">
    <Path d="M6 15 L17 6 L28 15 V28 H6 Z" fill="#E0F2FE" />
    <Path d="M3 16 L17 4 L31 16 L28.5 18.5 L17 9 L5.5 18.5 Z" fill="#EF4444" />
    <Rect x={13.5} y={18} width={7} height={10} rx={1} fill="#2563EB" />
  </Svg>
));

export const ElectricityBulbArt: React.FC = React.memo(() => (
  <Svg width={28} height={34} viewBox="0 0 28 34">
    <Circle cx={14} cy={13} r={10} fill="#F59E0B" />
    <Path d="M9 17 C9 21 10.5 22 10.5 25 H17.5 C17.5 22 19 21 19 17 Z" fill="#FBBF24" />
    <Path d="M11 14 L14 19 L17 14" stroke="#FEF3C7" strokeWidth={1.8} fill="none" />
    <Rect x={10} y={24} width={8} height={2.5} rx={1} fill="#D4D4D8" />
    <Rect x={11} y={27.5} width={6} height={2.5} rx={1} fill="#A1A1AA" />
  </Svg>
));

export const LoanBagArt: React.FC = React.memo(() => (
  <Svg width={34} height={34} viewBox="0 0 34 34">
    <Path d="M10 9 L14 5 H18 L20 9 Z" fill="#B45309" />
    <Path d="M14 9 C8 12 6 20 8 27 C10 30 22 30 23 27 C24 20 22 12 17 9 Z" fill="#D97706" />
    <Rect x={18} y={16} width={13} height={13} rx={2.5} fill="#3B82F6" />
    <Rect x={18} y={16} width={13} height={4} rx={1.5} fill="#1D4ED8" />
    <SvgText x={20.2} y={26.5} fontSize={7.8} fontWeight="bold" fill="#FFFFFF">31</SvgText>
  </Svg>
));

export const SimCardArt: React.FC = React.memo(() => (
  <Svg width={28} height={32} viewBox="0 0 28 32">
    <G transform="rotate(-12 14 16)">
      <Path d="M6 3 H18 L23 8 V28 H6 Z" fill="#DC2626" stroke="#FCA5A5" strokeWidth={0.8} />
      <Rect x={9.5} y={13} width={10} height={11} rx={1.8} fill="#FBBF24" />
      <Path d="M14.5 13 V24 M9.5 18.5 H19.5" stroke="#B45309" strokeWidth={0.9} />
    </G>
  </Svg>
));

/* ---------- LOANS ILLUSTRATED ICONS ---------- */

export const PersonalLoanArt: React.FC = React.memo(() => (
  <Svg width={34} height={34} viewBox="0 0 34 34">
    <Circle cx={13} cy={10} r={4.5} fill="#FDBA74" />
    <Path d="M5 29 C5 20 8 17 13 17 C18 17 21 20 21 29 Z" fill="#8B5CF6" />
    <Path d="M22 16 C18 18 17 23 18 28 C19 30 28 30 29 28 C30 23 28 18 24 16 Z" fill="#D97706" />
  </Svg>
));

export const MutualFundsLoanArt: React.FC = React.memo(() => (
  <Svg width={36} height={34} viewBox="0 0 36 34">
    <Rect x={4} y={18} width={6} height={12} rx={1.5} fill="#2DD4BF" />
    <Rect x={12} y={12} width={6} height={18} rx={1.5} fill="#14B8A6" />
    <Rect x={20} y={6} width={6} height={24} rx={1.5} fill="#0D9488" />
    <Path d="M25 18 C21 20 20 24 21 29 C22 31 31 31 32 29 C33 24 31 20 27 18 Z" fill="#D97706" />
  </Svg>
));

export const GoldLoanArt: React.FC = React.memo(() => (
  <Svg width={36} height={34} viewBox="0 0 36 34">
    <Circle cx={13} cy={22} r={6} fill="#F59E0B" />
    <Circle cx={13} cy={22} r={3.5} fill="#FDE047" />
    <Circle cx={16} cy={13} r={5} fill="#FBBF24" />
    <Circle cx={16} cy={13} r={2.8} fill="#FEF08A" />
    <Path d="M24 16 C20 18 19 23 20 28 C21 30 31 30 32 28 C33 23 31 18 26 16 Z" fill="#D97706" />
  </Svg>
));

export const CreditScoreGaugeArt: React.FC = React.memo(() => (
  <Svg width={40} height={32} viewBox="0 0 40 32">
    <Path d="M5 24 A15 15 0 0 1 14 10" stroke="#EF4444" strokeWidth={5} fill="none" strokeLinecap="round" />
    <Path d="M14 10 A15 15 0 0 1 26 10" stroke="#38BDF8" strokeWidth={5} fill="none" strokeLinecap="round" />
    <Path d="M26 10 A15 15 0 0 1 35 24" stroke="#22C55E" strokeWidth={5} fill="none" strokeLinecap="round" />
    <Path d="M20 22 L28 14" stroke="#FACC15" strokeWidth={2.4} strokeLinecap="round" />
    <Circle cx={20} cy={22} r={2.5} fill="#FFFFFF" />
    <Rect x={7} y={21} width={26} height={9} rx={2.5} fill="#FACC15" />
    <SvgText x={10} y={28} fontSize={6.8} fontWeight="900" fill="#111827">Latest</SvgText>
  </Svg>
));

export const FastagCarArt: React.FC = React.memo(() => (
  <Svg width={38} height={34} viewBox="0 0 38 34">
    <SvgText x={5} y={8} fontSize={6.5} fontWeight="900" fill="#2DD4BF">FASTag</SvgText>
    <Path d="M7 22 L10 14 H27 L31 22 Z" fill="#2DD4BF" />
    <Rect x={5} y={20} width={28} height={8} rx={3} fill="#14B8A6" />
    <Circle cx={11} cy={28} r={3} fill="#0F172A" stroke="#5EEAD4" strokeWidth={1.2} />
    <Circle cx={27} cy={28} r={3} fill="#0F172A" stroke="#5EEAD4" strokeWidth={1.2} />
  </Svg>
));

/* ---------- SEARCH "NEW FOR YOU" LARGE CARD ILLUSTRATIONS ---------- */

export const CreditVideoArt: React.FC = React.memo(() => (
  <Svg width={150} height={96} viewBox="0 0 150 96">
    {/* Sparkles */}
    <Path d="M20 22 L22 27 L27 29 L22 31 L20 36 L18 31 L13 29 L18 27 Z" fill="#FDE68A" />
    <Path d="M30 40 L31.5 43 L34.5 44.5 L31.5 46 L30 49 L28.5 46 L25.5 44.5 L28.5 43 Z" fill="#FDE68A" />
    {/* Video Player Card */}
    <G transform="rotate(-6 68 48)">
      <Rect x={34} y={20} width={72} height={54} rx={8} fill="#2563EB" />
      <Path d="M64 36 L82 47 L64 58 Z" fill="#FFFFFF" />
      <Rect x={40} y={66} width={60} height={3.5} rx={1.75} fill="#EF4444" />
    </G>
    {/* Credit Gauge Circle */}
    <Circle cx={102} cy={52} r={24} fill="#DBEAFE" stroke="#1E3A8A" strokeWidth={2} />
    <Path d="M84 56 A18 18 0 0 1 94 37" stroke="#EF4444" strokeWidth={6} fill="none" />
    <Path d="M94 37 A18 18 0 0 1 110 37" stroke="#FACC15" strokeWidth={6} fill="none" />
    <Path d="M110 37 A18 18 0 0 1 120 56" stroke="#22C55E" strokeWidth={6} fill="none" />
    <Path d="M102 55 L110 42" stroke="#111827" strokeWidth={2.5} strokeLinecap="round" />
    <Circle cx={102} cy={55} r={3} fill="#111827" />
  </Svg>
));

export const GoldRatesArt: React.FC = React.memo(() => (
  <Svg width={160} height={112} viewBox="0 0 160 112" preserveAspectRatio="xMidYMax slice">
    <Defs>
      <LinearGradient id="goldGlow" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0%" stopColor="#FACC15" stopOpacity={0.55} />
        <Stop offset="100%" stopColor="#000000" stopOpacity={0} />
      </LinearGradient>
    </Defs>
    <Rect width={160} height={112} fill="#080600" />
    {/* Filled chart area */}
    <Path
      d="M0 95 L22 86 L40 90 L62 66 L78 72 L102 48 L118 54 L144 20 L160 28 L160 112 L0 112 Z"
      fill="url(#goldGlow)"
    />
    {/* Bright line chart */}
    <Path
      d="M0 95 L22 86 L40 90 L62 66 L78 72 L102 48 L118 54 L144 20 L160 28"
      stroke="#FDE047"
      strokeWidth={2.2}
      fill="none"
    />
    <Circle cx={144} cy={20} r={4} fill="#FEF08A" />
    {/* Gold bullion bars */}
    <Rect x={82} y={84} width={34} height={12} rx={2} fill="#EAB308" stroke="#FEF08A" strokeWidth={0.8} />
    <Rect x={110} y={84} width={34} height={12} rx={2} fill="#CA8A04" stroke="#FEF08A" strokeWidth={0.8} />
    <Rect x={96} y={71} width={34} height={13} rx={2} fill="#FACC15" stroke="#FEF08A" strokeWidth={0.8} />
    <SvgText x={102} y={80.5} fontSize={7.5} fontWeight="bold" fill="#713F12">24K</SvgText>
  </Svg>
));

/* ---------- CHECK BALANCE OVERLAPPING CREDIT CARDS ---------- */

export const CheckBalanceCardsArt: React.FC = React.memo(() => (
  <Svg width={78} height={58} viewBox="0 0 78 58">
    <G transform="rotate(-12 24 30)">
      <Rect x={6} y={8} width={34} height={46} rx={5} fill="#141312" stroke="#D4AF37" strokeWidth={1.1} />
      <Rect x={13} y={24} width={16} height={12} rx={2} fill="#EAB308" opacity={0.8} />
    </G>
    <G transform="rotate(6 52 30)">
      <Rect x={34} y={10} width={34} height={46} rx={5} fill="#2E1B7A" stroke="#818CF8" strokeWidth={1.1} />
      <Rect x={42} y={26} width={14} height={10} rx={2} fill="#FACC15" opacity={0.85} />
    </G>
  </Svg>
));

/* ---------- SEND MONEY WAVY CONTOUR BACKGROUND ---------- */

export const SendMoneyWaveBg: React.FC = React.memo(() => (
  <Svg width="100%" height={180} viewBox="0 0 360 180" style={{ position: 'absolute', top: 0, left: 0 }}>
    {Array.from({ length: 14 }).map((_, i) => {
      const y = i * 13;
      return (
        <Path
          key={i}
          d={`M0 ${y} Q45 ${y + 8} 90 ${y} T180 ${y} T270 ${y} T360 ${y}`}
          stroke="#26183D"
          strokeWidth={1.2}
          fill="none"
          opacity={0.75}
        />
      );
    })}
  </Svg>
));
