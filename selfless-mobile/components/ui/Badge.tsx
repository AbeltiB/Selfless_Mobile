import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Txt } from './Typography';
import { Colors, Radius, Spacing } from '../../constants/theme';

type BadgeVariant = 'primary' | 'gold' | 'red' | 'neutral' | 'success';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

const VARIANT_STYLES: Record<BadgeVariant, { bg: string; text: string }> = {
  primary: { bg: Colors.primaryMuted, text: Colors.primary },
  gold: { bg: Colors.goldMuted, text: '#A07A10' },
  red: { bg: Colors.redMuted, text: Colors.red },
  neutral: { bg: Colors.borderLight, text: Colors.inkSecondary },
  success: { bg: '#E8F5E9', text: '#2E7D32' },
};

export function Badge({ label, variant = 'neutral', size = 'md', style }: BadgeProps) {
  const { bg, text } = VARIANT_STYLES[variant];
  const isSmall = size === 'sm';

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: bg, paddingHorizontal: isSmall ? 6 : 10, paddingVertical: isSmall ? 2 : 4 },
        style,
      ]}
    >
      <Txt
        variant={isSmall ? 'captionBold' : 'label'}
        color={text}
        style={{ letterSpacing: 0.3 }}
      >
        {label}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
});