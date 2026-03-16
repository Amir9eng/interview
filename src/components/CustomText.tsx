import React, { ReactNode } from 'react';
import { Text as RNText, TextProps, StyleSheet } from 'react-native';
import { theme } from '../constants/theme';

interface CustomTextProps extends TextProps {
  children?: ReactNode;
  variant?: keyof typeof theme.typography;
  color?: keyof typeof theme.colors;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

export const CustomText: React.FC<CustomTextProps> = ({
  children,
  variant = 'body',
  color = 'textLight',
  align = 'left',
  style,
  ...props
}) => {
  const textStyle = theme.typography[variant];
  const textColor = theme.colors[color];

  return (
    <RNText
      style={[
        {
          color: textColor,
          textAlign: align,
          ...textStyle,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
};
