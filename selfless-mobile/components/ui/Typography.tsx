import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { Colors, Typography as T } from '../../constants/theme';

interface TypographyProps extends TextProps {
  variant?: keyof typeof T;
  color?: string;
  align?: 'left' | 'center' | 'right';
}

export function Txt({
  variant = 'body',
  color = Colors.ink,
  align = 'left',
  style,
  children,
  ...rest
}: TypographyProps) {
  return (
    <Text
      style={[T[variant], { color, textAlign: align }, style]}
      {...rest}
    >
      {children}
    </Text>
  );
}