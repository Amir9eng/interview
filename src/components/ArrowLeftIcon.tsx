import React from 'react';
import { Svg, Path } from 'react-native-svg';

export const ArrowLeftIcon = ({ width = 20, height = 20, color = 'white' }: { width?: number; height?: number; color?: string }) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 20 20" fill="none">
      <Path
        d="M7.97508 4.94165L2.91675 9.99998L7.97508 15.0583"
        stroke={color}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M17.0833 10H3.05835"
        stroke={color}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
