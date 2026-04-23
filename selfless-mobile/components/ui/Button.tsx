import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  ActivityIndicator,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Txt } from './Typography';
import { Colors, Radius, Spacing } from '../../constants/theme';

type ButtonVariant = 'primary' | 'gold' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  style?: ViewStyle;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  style,
}: ButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    if (disabled || isLoading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 20, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 20, stiffness: 300 });
  };

  const sizeStyles = {
    sm: { paddingVertical: 8, paddingHorizontal: 16, minHeight: 36 },
    md: { paddingVertical: 14, paddingHorizontal: 24, minHeight: 50 },
    lg: { paddingVertical: 18, paddingHorizontal: 32, minHeight: 58 },
  }[size];

  const textVariant = size === 'sm' ? 'label' : 'bodyMedium';
  const opacity = disabled ? 0.45 : 1;

  const renderContent = (textColor: string) => (
    <View style={styles.inner}>
      {icon && iconPosition === 'left' && (
        <View style={{ marginRight: Spacing.sm }}>{icon}</View>
      )}
      {isLoading ? (
        <ActivityIndicator color={textColor} size="small" />
      ) : (
        <Txt variant={textVariant} color={textColor} style={{ fontFamily: 'PlusJakartaSans_600SemiBold' }}>
          {label}
        </Txt>
      )}
      {icon && iconPosition === 'right' && (
        <View style={{ marginLeft: Spacing.sm }}>{icon}</View>
      )}
    </View>
  );

  if (variant === 'primary') {
    return (
      <AnimatedTouchable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
        style={[animatedStyle, fullWidth && { width: '100%' }, style]}
        disabled={disabled || isLoading}
      >
        <LinearGradient
          colors={[Colors.primaryLight, Colors.primary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.base, sizeStyles, { opacity, borderRadius: Radius.lg }]}
        >
          {renderContent(Colors.white)}
        </LinearGradient>
      </AnimatedTouchable>
    );
  }

  if (variant === 'gold') {
    return (
      <AnimatedTouchable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
        style={[animatedStyle, fullWidth && { width: '100%' }, style]}
        disabled={disabled || isLoading}
      >
        <LinearGradient
          colors={['#D4AF37', Colors.gold]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.base, sizeStyles, { opacity, borderRadius: Radius.lg }]}
        >
          {renderContent('#1A1A2E')}
        </LinearGradient>
      </AnimatedTouchable>
    );
  }

  const outlineStyle = {
    outline: {
      bg: 'transparent',
      border: Colors.primary,
      text: Colors.primary,
    },
    ghost: {
      bg: 'transparent',
      border: 'transparent',
      text: Colors.primary,
    },
    danger: {
      bg: Colors.redMuted,
      border: Colors.red,
      text: Colors.red,
    },
  }[variant] ?? { bg: 'transparent', border: Colors.primary, text: Colors.primary };

  return (
    <AnimatedTouchable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
      style={[
        styles.base,
        sizeStyles,
        {
          backgroundColor: outlineStyle.bg,
          borderWidth: variant === 'ghost' ? 0 : 1.5,
          borderColor: outlineStyle.border,
          borderRadius: Radius.lg,
          opacity,
        },
        animatedStyle,
        fullWidth && { width: '100%' },
        style,
      ]}
      disabled={disabled || isLoading}
    >
      {renderContent(outlineStyle.text)}
    </AnimatedTouchable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});