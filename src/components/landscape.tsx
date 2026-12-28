import Svg, { Circle, Defs, G, LinearGradient, Mask, Path, Rect, Stop } from 'react-native-svg';

type LandscapeProps = {
  width: number;
};

/** Paysage décoratif des en-têtes. Le bas se fond dans la page, derrière la carte suivante. */
export function Landscape({ width }: LandscapeProps) {
  return (
    <Svg width={width} height={(width * 180) / 220} viewBox="0 0 220 180">
      <Defs>
        <LinearGradient id="far" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#A9D3AE" />
          <Stop offset="1" stopColor="#E3F3E6" stopOpacity={0} />
        </LinearGradient>
        <LinearGradient id="near" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#74B97B" />
          <Stop offset="1" stopColor="#CBE8CE" stopOpacity={0} />
        </LinearGradient>
        <LinearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#000000" />
          <Stop offset="0.45" stopColor="#FFFFFF" />
        </LinearGradient>
        <Mask id="fadeLeft">
          <Rect width="220" height="180" fill="url(#fade)" />
        </Mask>
      </Defs>
      <G mask="url(#fadeLeft)">
        <Circle cx="150" cy="28" r="21" fill="#FFE09A" />
        <Path
          d="M0 118 C40 96 74 58 98 38 Q107 31 116 38 L146 62 L176 42 Q184 37 192 42 L220 60 V180 H0 Z"
          fill="url(#far)"
        />
        <Path
          d="M20 132 C64 112 92 82 124 74 C152 67 184 74 220 62 V180 H20 Z"
          fill="url(#near)"
        />
        <Path
          d="M196 71 C168 76 146 84 158 94 C172 104 180 110 142 132 H186 C206 112 196 102 180 93 C170 86 182 78 200 71 Z"
          fill="#F1FAF2"
        />
      </G>
    </Svg>
  );
}
