import React from 'react';
import Svg, { Path, Rect, Circle, G } from 'react-native-svg';

export const HomeHeroGraphic: React.FC = React.memo(() => {
  return (
    <Svg width={290} height={88} viewBox="0 0 290 88">
      {/* Subtle cloud silhouette */}
      <Path
        d="M10 88 Q25 46 65 56 Q95 20 140 38 Q175 18 215 44 Q250 30 280 58 Q288 70 290 88 Z"
        fill="#1E1E24"
        opacity={0.7}
      />
      {/* Left sparkle */}
      <Path d="M40 24 L43 32 L51 35 L43 38 L40 46 L37 38 L29 35 L37 32 Z" fill="#FBBF24" opacity={0.9} />
      {/* Right sparkle */}
      <Path d="M236 16 L240 26 L250 30 L240 34 L236 44 L232 34 L222 30 L232 26 Z" fill="#F59E0B" opacity={0.85} />
      {/* Small lower right sparkle */}
      <Path d="M266 52 L268 58 L274 60 L268 62 L266 68 L264 62 L258 60 L264 58 Z" fill="#FBBF24" opacity={0.8} />
      {/* Motion lines */}
      <Rect x={76} y={40} width={30} height={2.5} rx={1.25} fill="#F59E0B" opacity={0.7} />
      <Rect x={86} y={48} width={22} height={2} rx={1} fill="#FBBF24" opacity={0.5} />
      {/* Tilted phone illustration */}
      <G transform="translate(132, 8) rotate(12)">
        <Rect x={0} y={0} width={58} height={82} rx={11} fill="#818CF8" />
        <Rect x={5} y={6} width={48} height={70} rx={7} fill="#EEF2FF" />
        {/* Stylized directional arrow */}
        <Path d="M22 44 L40 50 L22 66 L26 52 Z" fill="#F97316" />
        <Path d="M22 44 L40 50 L26 52 Z" fill="#16A34A" />
      </G>
      {/* Floating green PIN pill */}
      <Rect x={98} y={32} width={60} height={18} rx={9} fill="#10B981" />
      <Circle cx={114} cy={41} r={2.6} fill="#FFFFFF" />
      <Circle cx={128} cy={41} r={2.6} fill="#FFFFFF" />
      <Circle cx={142} cy={41} r={2.6} fill="#FFFFFF" />
    </Svg>
  );
});
